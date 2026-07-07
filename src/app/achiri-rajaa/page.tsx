import { BusinessCardPage } from "@/components/business-card/BusinessCardPage";
import { businessCardMetadata } from "@/lib/metadata";

export const metadata = businessCardMetadata("Achiri Rajaa");

export default function AchiriRajaaPage() {
  return <BusinessCardPage slug="achiri-rajaa" />;
}
