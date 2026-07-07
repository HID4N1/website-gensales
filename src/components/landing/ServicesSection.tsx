import {
  BarChart3,
  Megaphone,
  Radar,
  Route,
  Store,
  UsersRound,
} from "lucide-react";

import { Container } from "@/components/layout/Container";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";

const iconMap = {
  megaphone: Megaphone,
  users: UsersRound,
  store: Store,
  radar: Radar,
  "bar-chart": BarChart3,
  route: Route,
};

export function ServicesSection() {
  return (
    <Section id="services" className="bg-[var(--color-light)]">
      <Container>
        <AnimatedSection>
          <Heading
            align="center"
            eyebrow="Services"
            title="Des solutions terrain pour piloter l’exécution commerciale"
            subtitle="Une offre pensée pour les marques, réseaux et équipes qui ont besoin d’une présence terrain structurée, mesurable et fiable."
          />
        </AnimatedSection>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Megaphone;

            return (
              <AnimatedSection key={service.title} delay={index * 0.05}>
                <Card className="group h-full overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-[var(--color-blue)]/20 hover:shadow-2xl hover:shadow-slate-900/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-navy)] text-white transition group-hover:bg-[var(--color-accent)] group-hover:text-white">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-[var(--color-navy)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
