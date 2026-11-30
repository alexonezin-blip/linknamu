import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크나무",
  description: "내 모든 링크를 한 페이지에 모아 하나의 URL로 공유하세요.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="relative isolate min-h-dvh overflow-x-hidden bg-linear-to-b from-[#fdf8f1] via-[#fdeee2] to-[#fadccb] font-sans text-stone-800 antialiased dark:from-stone-950 dark:via-[#22180f] dark:to-[#2e1d14] dark:text-stone-100">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-24 -left-20 size-72 rounded-full bg-orange-200/50 blur-3xl dark:bg-orange-900/20" />
          <div className="absolute top-1/3 -right-24 size-80 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-900/15" />
          <div className="absolute -bottom-20 left-1/4 size-72 rounded-full bg-amber-100/60 blur-3xl dark:bg-amber-900/15" />
        </div>
        {children}
      </body>
    </html>
  );
}
