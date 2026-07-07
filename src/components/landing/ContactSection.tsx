import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { company } from "@/data/company";
import { normalizePhone, whatsappUrl } from "@/lib/utils";

const contactItems = [
  { label: "Email", value: company.email, icon: Mail, href: `mailto:${company.email}` },
  { label: "Téléphone", value: company.phone, icon: Phone, href: `tel:${normalizePhone(company.phone)}` },
  { label: "Localisation", value: company.location, icon: MapPin },
];

export function ContactSection() {
  return (
    <Section id="contact" className="bg-[var(--color-light)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <AnimatedSection>
            <Heading
              eyebrow="Contact"
              title="Parlons de vos opérations terrain"
              subtitle="GenSales Morocco est prêt à accompagner vos actions commerciales, vos animations POS et vos besoins de supervision opérationnelle."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappUrl(company.whatsapp, "Bonjour GenSales Morocco, je souhaite vous contacter.")}>
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp
              </Button>
              <Button href={`mailto:${company.email}`} variant="secondary">
                <Mail size={18} aria-hidden="true" />
                Envoyer un email
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Card className="grid gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-blue)]">
                  {company.name}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[var(--color-navy)]">
                  Coordination commerciale et terrain
                </h3>
              </div>
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-[var(--color-blue)]/30 hover:bg-slate-50"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-blue)]/10 text-[var(--color-blue)]">
                    <item.icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-500">{item.label}</span>
                    <span className="block font-semibold text-[var(--color-navy)]">{item.value}</span>
                  </span>
                </a>
              ))}
            </Card>
          </AnimatedSection>
        </div>
      </Container>
    </Section>
  );
}
