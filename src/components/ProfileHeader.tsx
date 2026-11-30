import Image from "next/image";
import { PROFILE } from "@/lib/links";

export default function ProfileHeader() {
  return (
    <section className="text-center" aria-label="프로필">
      <Image
        src={PROFILE.photo}
        alt={`${PROFILE.name} 프로필 사진`}
        width={224}
        height={224}
        priority
        className="mx-auto mb-5 size-44 rounded-full sm:size-56 border-4 border-green-700 object-cover dark:border-green-400"
      />
      <h1 className="text-2xl">{PROFILE.name}</h1>
      <p className="mt-1 text-green-800/80 dark:text-green-200/80">{PROFILE.bio}</p>
    </section>
  );
}
