import { company } from "@/data/company";
import type { Person } from "@/types/person";

export const team: Person[] = [
  {
    slug: "adil-maanane",
    fullName: "Adil Maanane",
    role: "Représentant GenSales",
    company: company.name,
    phone: company.phone,
    whatsapp: company.whatsapp,
    email: company.email,
    location: company.location,
    initials: "AM",
    vcardUrl: "/vcard/adil-maanane.vcf",
    profileUrl: "/adil-maanane",
  },
  {
    slug: "widad-moumkine",
    fullName: "Widad Moumkine",
    role: "Représentant GenSales",
    company: company.name,
    phone: company.phone,
    whatsapp: company.whatsapp,
    email: company.email,
    location: company.location,
    initials: "WM",
    vcardUrl: "/vcard/widad-moumkine.vcf",
    profileUrl: "/widad-moumkine",
  },
  {
    slug: "achiri-rajaa",
    fullName: "Achiri Rajaa",
    role: "Représentant GenSales",
    company: company.name,
    phone: company.phone,
    whatsapp: company.whatsapp,
    email: company.email,
    location: company.location,
    initials: "AR",
    vcardUrl: "/vcard/achiri-rajaa.vcf",
    profileUrl: "/achiri-rajaa",
  },
];

export function getPersonBySlug(slug: string) {
  return team.find((person) => person.slug === slug);
}
