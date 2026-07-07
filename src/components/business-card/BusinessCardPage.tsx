import { notFound } from "next/navigation";
import Link from "next/link";

import { CompanySection } from "@/components/business-card/CompanySection";
import { ContactDetails } from "@/components/business-card/ContactDetails";
import { ProfileHero } from "@/components/business-card/ProfileHero";
import { QuickActions } from "@/components/business-card/QuickActions";
import { SocialLinks } from "@/components/business-card/SocialLinks";
import { PageTransition } from "@/components/shared/PageTransition";
import { getPersonBySlug } from "@/data/team";

type BusinessCardPageProps = {
  slug: string;
};

export function BusinessCardPage({ slug }: BusinessCardPageProps) {
  const person = getPersonBySlug(slug);

  if (!person) {
    notFound();
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[var(--color-navy)] px-4 py-6 text-white sm:px-6 sm:py-10">
        <div className="mx-auto flex max-w-xl flex-col gap-5">
          <Link
            href="/"
            className="self-start rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-semibold text-white/78 backdrop-blur transition hover:bg-white/12 hover:text-white"
          >
            Retour au site GenSales
          </Link>
          <ProfileHero person={person} />
          <QuickActions person={person} />
          <SocialLinks person={person} />
          <ContactDetails person={person} />
          <CompanySection />
          <p className="pb-3 text-center text-xs text-white/46">
            © {new Date().getFullYear()} GenSales Morocco
          </p>
        </div>
      </main>
    </PageTransition>
  );
}
