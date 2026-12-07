/*
 * 밤티 면접 시뮬레이션 — AI 목소리 워커
 *
 * Supertonic 3(Supertone Inc., BigScience OpenRAIL-M) 음성 합성 모델을 이 브라우저 안에서 돌린다.
 * 모델은 Hugging Face에서 받아 Cache Storage에 넣어 두고, 읽을 문장은 기기 밖으로 보내지 않는다.
 * 추론 순서는 Supertone이 공개한 웹 예제(MIT)를 따랐다.
 *
 * 메시지
 *   → { type: "status" }                         ← { type: "status", cached, webgpu }
 *   → { type: "load", download }                 ← { type: "progress", loaded, total, stage } … { type: "ready" } | { type: "error", code, message }
 *   → { type: "speak", id, text, voice, speed, lang }(lang: "ko" | "ja")  ← { type: "audio", id, pcm, sampleRate } | { type: "error", id, message }
 *   → { type: "clear" }                          ← { type: "cleared" }
 */

const ORT_VERSION = "1.31.1";
const ORT_BASE = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VERSION}/dist/`;
// 저장소가 바뀌어도 같은 파일을 받도록 커밋을 고정한다
const MODEL_BASE = "https://huggingface.co/Supertone/supertonic-3/resolve/3cadd1ee6394adea1bd021217a0e650ede09a323/";
const CACHE_NAME = "bamti-interview-tts-v1";

// 진행 막대용 바이트 수(고정 커밋 기준)
const FILES = [
  { path: "onnx/tts.json", bytes: 8253 },
  { path: "onnx/unicode_indexer.json", bytes: 277676 },
  { path: "onnx/duration_predictor.onnx", bytes: 3700147 },
  { path: "onnx/text_encoder.onnx", bytes: 36416150 },
  { path: "onnx/vector_estimator.onnx", bytes: 256534781 },
  { path: "onnx/vocoder.onnx", bytes: 101424195 },
];
const RUNTIME_BYTES = 29520971; // ort-wasm-simd-threaded.jsep.wasm
const VOICES = ["M1", "M2", "M3", "M4", "M5", "F1", "F2", "F3", "F4", "F5"];
const TOTAL_STEP = 8;
const SILENCE_SEC = 0.3;

// 엔진 스크립트가 전역에 `var ort`를 만들므로 같은 이름을 let으로 두면 importScripts가 실패한다
let rt = null;
let tts = null; // { cfg, indexer, dp, enc, est, voc }
let loading = null;
const styles = new Map();

// ── 저장 ──────────────────────────────────────────────────

async function openCache() {
  try {
    return await caches.open(CACHE_NAME);
  } catch {
    return null; // 제3자 iframe 등에서 막힐 수 있다
  }
}

async function isCached() {
  const cache = await openCache();
  if (!cache) return false;
  for (const f of FILES) if (!(await cache.match(MODEL_BASE + f.path))) return false;
  return true;
}

/** 캐시에 있으면 꺼내고, 없으면 받으면서 진행을 알린 뒤 캐시에 넣는다 */
async function getBytes(url, onChunk, allowDownload) {
  const cache = await openCache();
  const hit = cache && (await cache.match(url));
  if (hit) {
    const buf = new Uint8Array(await hit.arrayBuffer());
    onChunk(buf.byteLength);
    return buf;
  }
  if (!allowDownload) throw Object.assign(new Error("not cached"), { code: "not-cached" });
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
  const reader = res.body.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    size += value.byteLength;
    onChunk(value.byteLength);
  }
  const buf = new Uint8Array(size);
  let o = 0;
  for (const p of parts) {
    buf.set(p, o);
    o += p.byteLength;
  }
  if (cache) {
    try {
      await cache.put(url, new Response(buf));
    } catch {
      /* 저장 공간이 모자라면 이번 방문에만 쓴다 */
    }
  }
  return buf;
}

// ── 준비 ──────────────────────────────────────────────────

async function hasWebGpu() {
  try {
    if (!self.navigator || !navigator.gpu) return false;
    return !!(await navigator.gpu.requestAdapter());
  } catch {
    return false;
  }
}

async function load(download) {
  if (tts) return;
  if (!(await hasWebGpu())) throw Object.assign(new Error("no webgpu"), { code: "no-webgpu" });

  const total = FILES.reduce((n, f) => n + f.bytes, 0) + RUNTIME_BYTES;
  let loaded = 0;
  let last = 0;
  const tick = (n, stage = "download") => {
    loaded += n;
    const now = Date.now();
    if (now - last > 120 || loaded >= total) {
      last = now;
      postMessage({ type: "progress", loaded: Math.min(loaded, total), total, stage });
    }
  };

  if (!rt) {
    importScripts(ORT_BASE + "ort.webgpu.min.js");
    rt = self.ort;
    rt.env.wasm.wasmPaths = ORT_BASE;
    rt.env.wasm.numThreads = 1;
  }

  const bytes = {};
  for (const f of FILES) bytes[f.path] = await getBytes(MODEL_BASE + f.path, (n) => tick(n), download);
  // 런타임 wasm은 jsDelivr에서 받고 브라우저 HTTP 캐시에 맡긴다 — 진행 막대만 채운다
  tick(RUNTIME_BYTES, "init");

  const dec = new TextDecoder();
  const cfg = JSON.parse(dec.decode(bytes["onnx/tts.json"]));
  const indexer = JSON.parse(dec.decode(bytes["onnx/unicode_indexer.json"]));
  const opts = { executionProviders: ["webgpu"], graphOptimizationLevel: "all" };
  const make = (p) => rt.InferenceSession.create(bytes[p], opts);
  const dp = await make("onnx/duration_predictor.onnx");
  const enc = await make("onnx/text_encoder.onnx");
  const est = await make("onnx/vector_estimator.onnx");
  const voc = await make("onnx/vocoder.onnx");
  tts = { cfg, indexer, dp, enc, est, voc };
}

async function getStyle(name) {
  const voice = VOICES.includes(name) ? name : "M1";
  if (styles.has(voice)) return styles.get(voice);
  const buf = await getBytes(`${MODEL_BASE}voice_styles/${voice}.json`, () => {}, true);
  const json = JSON.parse(new TextDecoder().decode(buf));
  const t = json.style_ttl;
  const d = json.style_dp;
  const style = {
    ttl: new rt.Tensor("float32", Float32Array.from(t.data.flat(Infinity)), t.dims),
    dp: new rt.Tensor("float32", Float32Array.from(d.data.flat(Infinity)), d.dims),
  };
  styles.set(voice, style);
  return style;
}

// ── 문장 처리(웹 예제와 같은 규칙, 한국어·일본어) ────────────────

const LANGS = new Set(["ko", "ja"]);

function preprocess(text, lang) {
  text = text.normalize("NFKD");
  text = text.replace(
    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]+/gu,
    "",
  );
  const rep = {
    "–": "-", "‑": "-", "—": "-", _: " ",
    "“": '"', "”": '"', "‘": "'", "’": "'", "´": "'", "`": "'",
    "[": " ", "]": " ", "|": " ", "/": " ", "#": " ", "→": " ", "←": " ",
    // 표정 태그(<laugh> 등)로 읽히지 않게 꺾쇠를 지운다
    "<": " ", ">": " ",
  };
  for (const [k, v] of Object.entries(rep)) text = text.replaceAll(k, v);
  text = text.replace(/[♥☆♡©\\]/g, "");
  text = text.replaceAll("@", " at ");
  text = text
    .replace(/ ,/g, ",").replace(/ \./g, ".").replace(/ !/g, "!").replace(/ \?/g, "?")
    .replace(/ ;/g, ";").replace(/ :/g, ":").replace(/ '/g, "'");
  while (text.includes('""')) text = text.replace('""', '"');
  while (text.includes("''")) text = text.replace("''", "'");
  text = text.replace(/\s+/g, " ").trim();
  if (!/[.!?;:,'"')\]}…。」』】〉》›»]$/.test(text)) text += ".";
  const tag = LANGS.has(lang) ? lang : "ko";
  return `<${tag}>${text}</${tag}>`;
}

/** 문단 → 문장 단위로 나눠 120자 안쪽으로 묶는다 */
function chunk(text, maxLen = 120) {
  const out = [];
  for (let para of text.trim().split(/\n\s*\n+/)) {
    para = para.trim();
    if (!para) continue;
    let cur = "";
    // 일본어 문장은 。！？ 뒤에 띄어쓰기가 없어 따로 자른다
    for (const s of para.split(/(?<=[.!?])\s+|(?<=[。！？])/)) {
      if (!s.trim()) continue;
      if (cur.length + s.length + 1 <= maxLen) cur += (cur && !/[。！？]$/.test(cur) ? " " : "") + s;
      else {
        if (cur) out.push(cur.trim());
        cur = s;
      }
    }
    if (cur) out.push(cur.trim());
  }
  return out;
}

function gaussian() {
  const u1 = Math.max(0.0001, Math.random());
  const u2 = Math.random();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

async function inferOne(text, style, speed, lang) {
  const { cfg, indexer, dp, enc, est, voc } = tts;
  const s = preprocess(text, lang);
  const len = s.length;
  const ids = new BigInt64Array(len);
  for (let j = 0; j < len; j++) {
    const cp = s.codePointAt(j);
    ids[j] = BigInt(cp < indexer.length ? indexer[cp] : -1);
  }
  const textIds = new rt.Tensor("int64", ids, [1, len]);
  const textMask = new rt.Tensor("float32", new Float32Array(len).fill(1), [1, 1, len]);

  const dpOut = await dp.run({ text_ids: textIds, style_dp: style.dp, text_mask: textMask });
  const duration = dpOut.duration.data[0] / speed;

  const encOut = await enc.run({ text_ids: textIds, style_ttl: style.ttl, text_mask: textMask });
  const textEmb = encOut.text_emb;

  const sr = cfg.ae.sample_rate;
  const chunkSize = cfg.ae.base_chunk_size * cfg.ttl.chunk_compress_factor;
  const latentDim = cfg.ttl.latent_dim * cfg.ttl.chunk_compress_factor;
  const wavLen = Math.floor(duration * sr);
  const latentLen = Math.max(1, Math.ceil(wavLen / chunkSize));

  // 배치 1개라 마스크는 모두 1
  let xt = new Float32Array(latentDim * latentLen);
  for (let i = 0; i < xt.length; i++) xt[i] = gaussian();
  const latentMask = new rt.Tensor("float32", new Float32Array(latentLen).fill(1), [1, 1, latentLen]);
  const totalStep = new rt.Tensor("float32", new Float32Array([TOTAL_STEP]), [1]);

  for (let step = 0; step < TOTAL_STEP; step++) {
    const out = await est.run({
      noisy_latent: new rt.Tensor("float32", xt, [1, latentDim, latentLen]),
      text_emb: textEmb,
      style_ttl: style.ttl,
      latent_mask: latentMask,
      text_mask: textMask,
      current_step: new rt.Tensor("float32", new Float32Array([step]), [1]),
      total_step: totalStep,
    });
    xt = Float32Array.from(out.denoised_latent.data);
  }

  const vocOut = await voc.run({ latent: new rt.Tensor("float32", xt, [1, latentDim, latentLen]) });
  const wav = vocOut.wav_tts.data;
  return wav.slice(0, Math.min(wav.length, wavLen));
}

async function speak(text, voice, speed, lang) {
  const style = await getStyle(voice);
  const sr = tts.cfg.ae.sample_rate;
  const parts = [];
  for (const c of chunk(text)) parts.push(await inferOne(c, style, speed, lang));
  const gap = Math.floor(SILENCE_SEC * sr);
  const size = parts.reduce((n, p) => n + p.length, 0) + gap * Math.max(0, parts.length - 1);
  const pcm = new Float32Array(size);
  let o = 0;
  parts.forEach((p, i) => {
    if (i > 0) o += gap;
    pcm.set(p, o);
    o += p.length;
  });
  return { pcm, sampleRate: sr };
}

// ── 메시지 ────────────────────────────────────────────────

// 합성은 한 번에 하나씩
let queue = Promise.resolve();

self.onmessage = async (e) => {
  const msg = e.data || {};
  if (msg.type === "status") {
    postMessage({ type: "status", cached: await isCached(), webgpu: await hasWebGpu(), ready: !!tts });
  } else if (msg.type === "load") {
    try {
      loading = loading || load(!!msg.download);
      await loading;
      postMessage({ type: "ready" });
    } catch (err) {
      loading = null;
      postMessage({ type: "error", code: err.code || "load-failed", message: String(err.message || err) });
    }
  } else if (msg.type === "speak") {
    queue = queue.then(async () => {
      try {
        if (!tts) throw new Error("not loaded");
        const { pcm, sampleRate } = await speak(String(msg.text || ""), msg.voice, Number(msg.speed) || 1, msg.lang);
        postMessage({ type: "audio", id: msg.id, pcm, sampleRate }, [pcm.buffer]);
      } catch (err) {
        postMessage({ type: "error", id: msg.id, message: String(err.message || err) });
      }
    });
  } else if (msg.type === "clear") {
    try {
      await caches.delete(CACHE_NAME);
    } catch {
      /* 무시 */
    }
    postMessage({ type: "cleared", cached: false });
  }
};
