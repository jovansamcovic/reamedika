import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { UslugePage } from "@/src/2-pages/usluge/usluge-page";
import { pageMetadata } from "@/src/6-shared/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/usluge/", page: "usluge" });
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <UslugePage />;
}
