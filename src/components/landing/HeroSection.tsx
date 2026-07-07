import { ArrowRight, BarChart3, CheckCircle2, MapPinned, ShieldCheck } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const stats = [
  { label: "Équipes terrain", icon: CheckCircle2 },
  { label: "Supervision opérationnelle", icon: ShieldCheck },
  { label: "Reporting structuré", icon: BarChart3 },
];

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[var(--color-navy)] pb-20 pt-16 text-white sm:pb-24 sm:pt-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(75,183,220,0.34),transparent_34%),radial-gradient(circle_at_80%_15%,rgba(143,42,142,0.24),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_45%)]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <AnimatedSection>
          <Badge>Performance terrain</Badge>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-normal text-white sm:text-5xl lg:text-6xl">
            Des opérations terrain structurées pour une performance commerciale mesurable
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            GenSales Morocco accompagne les entreprises dans le déploiement, la supervision
            et l’optimisation de leurs équipes terrain à travers le Maroc.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#services" size="lg">
              Découvrir nos services
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button href="#contact" size="lg" variant="outline">
              Contacter GenSales
            </Button>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur"
              >
                <stat.icon className="text-[var(--color-accent)]" size={20} aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-white/86">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} className="relative">
          <div className="rounded-[2rem] border border-white/14 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-white p-5 text-[var(--color-navy)] shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Centre opérationnel</p>
                  <p className="mt-1 text-xl font-bold">Couverture Maroc</p>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  Actif
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_0.9fr]">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <MapPinned size={17} className="text-[var(--color-blue)]" aria-hidden="true" />
                    Zones supervisées
                  </div>
                  <div className="mt-5 space-y-3">
                    {["Casablanca", "Rabat", "Marrakech", "Tanger"].map((city, index) => (
                      <div key={city}>
                        <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500">
                          <span>{city}</span>
                          <span>{82 + index * 4}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-[var(--color-blue)]"
                            style={{ width: `${82 + index * 4}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-2xl bg-[var(--color-navy)] p-4 text-white">
                    <p className="text-sm text-white/62">Visites suivies</p>
                    <p className="mt-2 text-3xl font-bold">1 240</p>
                    <p className="mt-1 text-xs text-[var(--color-accent)]">Reporting consolidé</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <p className="text-sm font-semibold text-slate-500">Qualité d’exécution</p>
                    <div className="mt-4 flex items-end gap-2">
                      {[36, 54, 48, 68, 76, 88].map((height, index) => (
                        <span
                          key={height + index}
                          className="flex-1 rounded-t-lg bg-[var(--color-accent)]/80"
                          style={{ height }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
