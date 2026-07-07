import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  title: "GenSales Morocco | Opérations terrain & performance commerciale",
  description:
    "GenSales Morocco accompagne les entreprises dans le déploiement, la supervision et l’optimisation de leurs opérations commerciales terrain.",
  metadataBase: new URL("https://gensalesmorocco.com"),
  openGraph: {
    title: "GenSales Morocco | Opérations terrain & performance commerciale",
    description:
      "Un partenaire terrain pour l’exécution commerciale, la supervision opérationnelle et la performance retail.",
    siteName: "GenSales Morocco",
    locale: "fr_MA",
    type: "website",
  },
};

export function businessCardMetadata(name: string): Metadata {
  return {
    title: `${name} | Carte professionnelle GenSales`,
    description: `Carte professionnelle digitale de ${name}, représentant GenSales Morocco.`,
  };
}
