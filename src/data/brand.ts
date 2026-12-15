export interface PhoneContact {
  id: string;
  label: string;
  display: string;
  telHref: string;
  whatsappDigits: string;
}

export const BRAND = {
  shortName: "M.K",
  name: "M.K Taller Metalúrgico",
  subtitle: "Herrería y Metalurgia",
  tagline: "Servicios metalúrgicos en general para el agro y la ciudad. Mantenimiento de tambos.",
  address: "27 de abril 1348",
  city: "Mayor Buratovich",
  region: "Mayor Buratovich y la zona",
  country: "Argentina",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=27+de+abril+1348,+Mayor+Buratovich,+Argentina",
  facebookUrl:
    "https://www.facebook.com/people/MKherreriaYmetalurgia/61597478427766/",
  phones: [
    {
      id: "line-1",
      label: "Línea 1",
      display: "0291 429-6756",
      telHref: "tel:+5492914296756",
      whatsappDigits: "5492914296756",
    },
    {
      id: "line-2",
      label: "Línea 2",
      display: "298 457-9507",
      telHref: "tel:+5492984579507",
      whatsappDigits: "5492984579507",
    },
  ] satisfies PhoneContact[],
} as const;

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
