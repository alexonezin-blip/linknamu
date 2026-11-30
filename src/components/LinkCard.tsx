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
      className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-green-300 bg-white px-4 py-3 transition active:scale-[0.98] active:border-green-700 sm:hover:border-green-700 dark:border-green-800 dark:bg-green-900 dark:sm:hover:border-green-400 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-green-700"
    >
      <span className="min-w-0 flex-1">
        <b className="block font-normal">{link.title}</b>
        <span className="block truncate text-sm text-green-800/70 dark:text-green-200/70">{link.description}</span>
      </span>
      <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800 dark:bg-green-800 dark:text-green-100" aria-label="클릭 수">
        {count}회
      </span>
    </a>
  );
}
