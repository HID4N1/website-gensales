import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/86 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <a href="#accueil" aria-label="Retour à l’accueil GenSales">
          <Logo />
        </a>
        <div className="flex items-center gap-4">
          <Navbar />
          <Button href="#contact" size="sm" className="hidden sm:inline-flex">
            Nous contacter
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </header>
  );
}
