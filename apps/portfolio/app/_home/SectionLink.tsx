import { ArrowUpRight } from "lucide-react";

export default function SectionLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex shrink-0 items-center gap-1 text-sm text-gray-400 hover:text-white"
    >
      {label} <ArrowUpRight className="size-4" />
    </a>
  );
}
