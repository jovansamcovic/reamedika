import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { ZakazivanjePage } from "@/src/2-pages/zakazivanje/zakazivanje-page";
import { pageMetadata } from "@/src/6-shared/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/zakazivanje/", page: "zakazivanje" });
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ZakazivanjePage />;
}
