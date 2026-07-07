import { Building2, Mail, MapPin, Phone, UserRound } from "lucide-react";

import { normalizePhone } from "@/lib/utils";
import type { Person } from "@/types/person";

type ContactDetailsProps = {
  person: Person;
};

const detailClasses =
  "flex items-start gap-4 rounded-2xl border border-white/10 bg-white/8 p-4 text-white backdrop-blur";

export function ContactDetails({ person }: ContactDetailsProps) {
  const details = [
    { label: "Téléphone", value: person.phone, icon: Phone, href: `tel:${normalizePhone(person.phone)}` },
    { label: "Email", value: person.email, icon: Mail, href: `mailto:${person.email}` },
    { label: "Entreprise", value: person.company, icon: Building2 },
    { label: "Fonction", value: person.role, icon: UserRound },
    { label: "Localisation", value: person.location, icon: MapPin },
  ];

  return (
    <section className="space-y-3">
      {details.map((detail) => {
        const content = (
          <>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--color-blue)]">
              <detail.icon size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/48">
                {detail.label}
              </span>
              <span className="mt-1 block font-semibold text-white">{detail.value}</span>
            </span>
          </>
        );

        if (detail.href) {
          return (
            <a key={detail.label} href={detail.href} className={detailClasses}>
              {content}
            </a>
          );
        }

        return (
          <div key={detail.label} className={detailClasses}>
            {content}
          </div>
        );
      })}
    </section>
  );
}
