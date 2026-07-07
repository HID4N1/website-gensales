import { Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/shared/Logo";
import { company } from "@/data/company";
import { navigation } from "@/data/navigation";
import { normalizePhone } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] py-12 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <Logo inverse />
            <p className="mt-5 max-w-md text-sm leading-7 text-white/68">
              {company.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Liens rapides
            </h2>
            <div className="mt-4 grid gap-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <a className="flex items-center gap-3 transition hover:text-white" href={`mailto:${company.email}`}>
                <Mail size={16} aria-hidden="true" />
                {company.email}
              </a>
              <a className="flex items-center gap-3 transition hover:text-white" href={`tel:${normalizePhone(company.phone)}`}>
                <Phone size={16} aria-hidden="true" />
                {company.phone}
              </a>
              <p className="flex items-center gap-3">
                <MapPin size={16} aria-hidden="true" />
                {company.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/52">
          © {new Date().getFullYear()} GenSales Morocco. Tous droits réservés.
        </div>
      </Container>
    </footer>
  );
}
