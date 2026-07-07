import { BarChart3, ClipboardCheck, MapPinned } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

const values = [
  {
    title: "Discipline opérationnelle",
    description: "Des méthodes claires pour coordonner les équipes et sécuriser l’exécution.",
    icon: ClipboardCheck,
  },
  {
    title: "Présence terrain",
    description: "Une proximité avec les points de vente et les zones prioritaires.",
    icon: MapPinned,
  },
  {
    title: "Données exploitables",
    description: "Des remontées fiables pour suivre la performance et orienter les décisions.",
    icon: BarChart3,
  },
];

export function AboutSection() {
  return (
    <Section id="a-propos" className="bg-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <AnimatedSection>
            <Heading
              eyebrow="À propos"
              title="Un partenaire opérationnel pour vos actions commerciales"
              subtitle="GenSales accompagne les clients entreprises dans l’exécution terrain, l’activation POS, la coordination des agents, la supervision quotidienne et le reporting structuré."
            />
          </AnimatedSection>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.08}>
                <Card className="group h-full transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-blue)]/10 text-[var(--color-blue)] transition group-hover:bg-[var(--color-blue)] group-hover:text-white">
                    <value.icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[var(--color-navy)]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
