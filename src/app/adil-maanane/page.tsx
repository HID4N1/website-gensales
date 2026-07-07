import { BusinessCardPage } from "@/components/business-card/BusinessCardPage";
import { businessCardMetadata } from "@/lib/metadata";

export const metadata = businessCardMetadata("Adil Maanane");

export default function AdilMaananePage() {
  return <BusinessCardPage slug="adil-maanane" />;
}
