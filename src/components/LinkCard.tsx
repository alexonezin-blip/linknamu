"use client";

import { useState } from "react";
import type { LinkItem } from "@/lib/links";

export default function LinkCard({ link, initialCount }: { link: LinkItem; initialCount: number }) {
  const [count, setCount] = useState(initialCount);

  function handleClick() {
    setCount((c) => c + 1);
    fetch(`/api/click/${link.id}`, { method: "POST", keepalive: true }).catch(() => {});
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex min-h-[72px] items-center gap-4 rounded-3xl border border-white/70 bg-white/45 px-5 py-4 shadow-[0_8px_30px_-12px_rgba(154,88,48,0.25)] backdrop-blur-xl transition duration-300 ease-out active:scale-[0.99] sm:hover:-translate-y-0.5 sm:hover:bg-white/65 sm:hover:shadow-[0_14px_36px_-14px_rgba(154,88,48,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 dark:border-white/10 dark:bg-white/5 dark:shadow-black/30 dark:sm:hover:bg-white/10"
    >
      <span className="min-w-0 flex-1">
        <b className="block font-semibold">{link.title}</b>
        <span className="mt-0.5 block truncate text-sm text-stone-500 dark:text-stone-400">{link.description}</span>
      </span>
      <span className="rounded-full bg-white/60 px-2.5 py-1 text-xs font-medium tabular-nums text-stone-500 dark:bg-white/10 dark:text-stone-300" aria-label="클릭 수">
        {count}회
      </span>
    </a>
  );
}
