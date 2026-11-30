// Links still pending from the client. Leave as null until the real value arrives;
// the page shows a "em breve" state instead of a broken link.
export const site = {
  // WhatsApp number with country and area code, digits only, e.g. "5591999999999".
  whatsappNumber: null as string | null,
  // External demand form, built with the client.
  formUrl: null as string | null,
  // Portfolio on Instagram (currently the @firmoleite profile).
  instagramUrl: null as string | null,
};

export function whatsappLink(message: string): string | null {
  if (!site.whatsappNumber) return null;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
