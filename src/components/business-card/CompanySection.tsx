import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";

export function CompanySection() {
  return (
    <section className="rounded-[2rem] bg-white p-6 text-[var(--color-navy)] shadow-2xl shadow-black/15">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-blue)]">
        GenSales Morocco
      </p>
      <h2 className="mt-3 text-2xl font-semibold">Exécution terrain et performance commerciale</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{company.description}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button href="/" variant="secondary" className="w-full">
          <ArrowLeft size={17} aria-hidden="true" />
          Accueil
        </Button>
        <Button href="/#contact" className="w-full">
          Contact
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
