import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { localizedPath, routing } from "@/src/i18n/routing";
import type { Clinic } from "@/src/5-entities/clinic";
import { ORG, SITE_URL } from "@/src/6-shared/config";

export const SHARE_IMAGE = { url: "/og-image.png", width: 1200, height: 630 };

type PageKey = "home" | "cenovnik" | "zakazivanje" | "usluge" | "oNama" | "edukacije" | "mediji" | "galerija" | "kontakt" | "utisci" | "blog";

type Options = {
  locale: string;
  path: string;
  /** Ključ u Metadata.* (naslov i opis), ili gotov naslov i opis (npr. za proceduru). */
  page?: PageKey;
  title?: string;
  description?: string;
  type?: "website" | "article";
};

/** Kanonski link + hreflang za sve jezike sajta. */
export function alternates(locale: string, path: string): Metadata["alternates"] {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      ...Object.fromEntries(routing.locales.map((code) => [code, localizedPath(code, path)])),
      "x-default": localizedPath(routing.defaultLocale, path),
    },
  };
}

export async function pageMetadata({ locale, path, page = "home", title, description, type = "website" }: Options): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const finalTitle = title ?? t(`${page}.title`);
  const finalDescription = description ?? t(`${page}.description`);
  const images = [{ ...SHARE_IMAGE, alt: t("imageAlt") }];

  return {
    title: page === "home" && !title ? { absolute: finalTitle } : finalTitle,
    description: finalDescription,
    alternates: alternates(locale, path),
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      siteName: t("siteName"),
      locale: "sr_RS",
      url: localizedPath(locale, path),
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: images.map((image) => image.url),
    },
  };
}

/** Klinika i sve ordinacije za Google. */
export function clinicJsonLd(locale: string, clinics: Clinic[]) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${SITE_URL}/#klinika`,
    name: ORG.name,
    alternateName: ORG.short,
    url: `${SITE_URL}${localizedPath(locale, "/")}`,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}${SHARE_IMAGE.url}`,
    telephone: ORG.phone,
    department: clinics.map((clinic) => ({
      "@type": "MedicalClinic",
      name: `${ORG.name}, ${clinic.name}`,
      telephone: clinic.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: clinic.address,
        addressLocality: clinic.city,
        addressCountry: clinic.country,
      },
      ...(clinic.position && {
        geo: { "@type": "GeoCoordinates", latitude: clinic.position.lat, longitude: clinic.position.lng },
      }),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(locale: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${localizedPath(locale, item.path)}`,
    })),
  };
}
