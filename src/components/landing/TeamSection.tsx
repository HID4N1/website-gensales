import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { team } from "@/data/team";

export function TeamSection() {
  return (
    <Section id="equipe" className="bg-white">
      <Container>
        <AnimatedSection>
          <Heading
            align="center"
            eyebrow="Équipe"
            title="Contacts professionnels"
            subtitle="Accédez rapidement aux cartes professionnelles digitales de vos interlocuteurs GenSales."
          />
        </AnimatedSection>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {team.map((person, index) => (
            <AnimatedSection key={person.slug} delay={index * 0.08}>
              <Card className="text-center transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--color-navy)] text-xl font-bold text-white">
                  {person.initials}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[var(--color-navy)]">
                  {person.fullName}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-500">{person.role}</p>
                <Button href={person.profileUrl} variant="secondary" className="mt-6 w-full">
                  Voir la carte
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </Section>
  );
}
