import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { Person } from "@/types/person";

export function SocialLinks({ person }: { person: Person }) {
  if (!person.linkedin) {
    return null;
  }

  return (
    <Button href={person.linkedin} variant="outline" className="w-full" target="_blank" rel="noreferrer">
      <ExternalLink size={17} aria-hidden="true" />
      LinkedIn
    </Button>
  );
}
