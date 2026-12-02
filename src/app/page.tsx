import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { LINKS } from "@/lib/links";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md px-6 pt-16 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-24">
      <ProfileHeader />
      <LinkList links={LINKS} />
    </main>
  );
}
