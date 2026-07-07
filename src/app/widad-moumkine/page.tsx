import { BusinessCardPage } from "@/components/business-card/BusinessCardPage";
import { businessCardMetadata } from "@/lib/metadata";

export const metadata = businessCardMetadata("Widad Moumkine");

export default function WidadMoumkinePage() {
  return <BusinessCardPage slug="widad-moumkine" />;
}
