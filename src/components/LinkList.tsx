"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/links";

type Counts = Record<string, number>;

/** 링크 목록과 클릭 수 상태를 관리한다. 처음엔 0회, 서버 값을 받으면 갱신 */
export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : null))
      .then((data) => {
        if (!data) return;
        // 받기 전에 누른 클릭(+1)이 덮어써져 줄어들지 않도록 큰 값을 유지
        setCounts((prev) => {
          const next: Counts = { ...prev };
          for (const [id, count] of Object.entries(data)) next[id] = Math.max(prev[id] ?? 0, count);
          return next;
        });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 화면은 바로 +1, 서버 응답이 오면 실제 값으로 맞춤
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch(`/api/click/${id}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? (res.json() as Promise<{ count?: number }>) : null))
      .then((data) => {
        const count = data?.count;
        if (typeof count === "number") setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, count) }));
      })
      .catch(() => {});
  }

  return (
    <ul className="mt-12 space-y-4" aria-label="링크 목록">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
