import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/landing/AboutSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { TeamSection } from "@/components/landing/TeamSection";
import { WhyGenSalesSection } from "@/components/landing/WhyGenSalesSection";
import { PageTransition } from "@/components/shared/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyGenSalesSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </PageTransition>
  );
}
