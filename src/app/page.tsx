import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { getClickCounts } from "@/lib/clicks";
import { LINKS } from "@/lib/links";

export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="mx-auto w-full max-w-md px-5 pt-12 sm:pt-16 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <ProfileHeader />
      <ul className="mt-8 space-y-5" aria-label="링크 목록">
        {LINKS.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={counts[link.id] ?? 0} />
          </li>
        ))}
      </ul>
    </main>
  );
}
