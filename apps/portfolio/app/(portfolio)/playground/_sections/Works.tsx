"use client";

import { useState } from "react";
import Work, { WorkItem } from "./Works/Work";
import WorkModal from "./Works/WorkModal";
import { works as allWorks } from "./Works/data";

const works = allWorks.filter((w) => !w.hidden);

export default function Works() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (item: WorkItem) => {
    const index = works.findIndex((w) => w.id === item.id);
    setSelectedIndex(index);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setModalOpen(true)),
    );
  };

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedIndex(null), 300);
  };

  const navigate = (index: number) => {
    setSelectedIndex(((index % works.length) + works.length) % works.length);
  };

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-white/80">Works</h2>
        <p className="mt-1 text-sm text-gray-500">바이브코딩 프로젝트 모음</p>
      </div>
      <Work items={works} onItemClick={openModal} />
      {selectedIndex !== null && (
        <WorkModal
          works={works}
          selectedIndex={selectedIndex}
          onNavigate={navigate}
          isOpen={modalOpen}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
