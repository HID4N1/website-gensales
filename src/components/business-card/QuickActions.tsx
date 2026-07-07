import { Download, Globe2, Mail, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { normalizePhone, whatsappUrl } from "@/lib/utils";
import type { Person } from "@/types/person";

type QuickActionsProps = {
  person: Person;
};

export function QuickActions({ person }: QuickActionsProps) {
  const message = `Bonjour ${person.fullName}, je vous contacte via votre carte GenSales.`;

  return (
    <section className="grid grid-cols-2 gap-3">
      <Button href={`tel:${normalizePhone(person.phone)}`} variant="primary" className="w-full">
        <Phone size={17} aria-hidden="true" />
        Appeler
      </Button>
      <Button href={whatsappUrl(person.whatsapp, message)} variant="outline" className="w-full">
        <MessageCircle size={17} aria-hidden="true" />
        WhatsApp
      </Button>
      <Button href={`mailto:${person.email}`} variant="outline" className="w-full">
        <Mail size={17} aria-hidden="true" />
        Email
      </Button>
      <Button href={person.vcardUrl} variant="outline" className="w-full" download>
        <Download size={17} aria-hidden="true" />
        Enregistrer
      </Button>
      <Button href="/" variant="secondary" className="col-span-2 w-full">
        <Globe2 size={17} aria-hidden="true" />
        Site web
      </Button>
    </section>
  );
}
