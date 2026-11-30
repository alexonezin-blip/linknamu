import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { getClickCounts } from "@/lib/clicks";
import { LINKS } from "@/lib/links";

export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="mx-auto w-full max-w-md px-6 pt-16 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-24">
      <ProfileHeader />
      <ul className="mt-12 space-y-4" aria-label="링크 목록">
        {LINKS.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={counts[link.id] ?? 0} />
          </li>
        ))}
      </ul>
    </main>
  );
}
