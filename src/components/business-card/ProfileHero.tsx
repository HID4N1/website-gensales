import { Logo } from "@/components/shared/Logo";
import type { Person } from "@/types/person";

type ProfileHeroProps = {
  person: Person;
};

export function ProfileHero({ person }: ProfileHeroProps) {
  return (
    <section className="rounded-[2rem] border border-white/14 bg-white/10 p-5 text-center text-white shadow-2xl shadow-black/20 backdrop-blur-xl">
      <Logo inverse className="justify-center" imageClassName="h-20 w-36" />
      <div className="mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-[var(--color-accent)] text-2xl font-bold text-white shadow-xl shadow-black/20">
        {person.initials}
      </div>
      <h1 className="mt-5 text-3xl font-semibold tracking-normal">{person.fullName}</h1>
      <p className="mt-2 text-sm font-semibold text-[var(--color-accent)]">{person.role}</p>
      <p className="mt-1 text-sm text-white/62">{person.company}</p>
    </section>
  );
}
