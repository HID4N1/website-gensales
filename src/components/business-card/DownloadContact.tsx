import { Download } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { Person } from "@/types/person";

export function DownloadContact({ person }: { person: Person }) {
  return (
    <Button href={person.vcardUrl} variant="outline" className="w-full" download>
      <Download size={17} aria-hidden="true" />
      Enregistrer le contact
    </Button>
  );
}
