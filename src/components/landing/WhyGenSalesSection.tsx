import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

const reasons = [
  "Une organisation adaptée aux opérations terrain",
  "Des équipes encadrées et suivies",
  "Une meilleure visibilité sur l’exécution",
  "Des rapports utiles pour la prise de décision",
];

export function WhyGenSalesSection() {
  return (
    <Section className="bg-[var(--color-navy)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(75,183,220,0.24),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(143,42,142,0.22),transparent_32%)]" />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <AnimatedSection>
            <Heading
              inverse
              eyebrow="Pourquoi GenSales"
              title="Pourquoi choisir GenSales Morocco ?"
              subtitle="Une approche terrain pragmatique, construite pour donner aux directions commerciales une lecture claire de l’exécution et de la performance."
            />
          </AnimatedSection>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <AnimatedSection key={reason} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-white/12 bg-white/8 p-6 backdrop-blur transition hover:bg-white/12">
                  <CheckCircle2 className="text-[var(--color-accent)]" size={24} aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold text-white">{reason}</h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
