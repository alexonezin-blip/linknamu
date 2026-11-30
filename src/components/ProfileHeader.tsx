import Image from "next/image";
import { PROFILE } from "@/lib/links";

export default function ProfileHeader() {
  return (
    <section className="flex flex-col items-center text-center" aria-label="프로필">
      <div className="rounded-full bg-linear-to-br from-white to-orange-100 p-1 shadow-[0_18px_40px_-12px_rgba(154,88,48,0.45)] dark:from-stone-700 dark:to-stone-900 dark:shadow-black/50">
        <Image
          src={PROFILE.photo}
          alt={`${PROFILE.name} 프로필 사진`}
          width={256}
          height={256}
          priority
          className="size-28 rounded-full object-cover sm:size-32"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{PROFILE.name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">{PROFILE.bio}</p>
    </section>
  );
}
