/** Autor sajta, za potpis u footeru. */
export const AUTHOR = "Jovan Samčović";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://reamedika.rs";

export const ORG = {
  name: "Poliklinika Rea Medika",
  short: "Rea Medika",
  /** Glavni broj za zakazivanje (TC Galerija). */
  phone: "+381 64 4455 600",
  whatsapp: "+381 69 445 5601",
  instagram: "https://www.instagram.com/reamedika/",
  facebook: "https://www.facebook.com/reamedika",
} as const;

/** „+381 64 4455 600“ → „tel:+381644455600“ */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export const whatsappHref = `https://wa.me/${ORG.whatsapp.replace(/\D/g, "")}`;
