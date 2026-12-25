import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ProcedurePage } from "@/src/2-pages/procedure/procedure-page";
import { fromPrice } from "@/src/5-entities/procedure";
import { getProcedure, getProcedures } from "@/src/5-entities/procedure/api/procedures";
import { pageMetadata } from "@/src/6-shared/lib/seo";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

/** Poznate procedure se grade unapred; nova iz admina se napravi pri prvoj poseti. */
export async function generateStaticParams() {
  return (await getProcedures()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const procedure = await getProcedure(slug);
  if (!procedure) return {};

  const t = await getTranslations({ locale, namespace: "Metadata" });
  const price = fromPrice(procedure.options);

  return pageMetadata({
    locale,
    path: `/procedure/${slug}/`,
    type: "article",
    title: t("procedure.title", { name: procedure.name }),
    description: price
      ? t("procedure.description", { lead: procedure.lead, price, duration: procedure.duration })
      : procedure.lead,
  });
}

export default async function Page({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const procedure = await getProcedure(slug);
  if (!procedure) notFound();
  return <ProcedurePage procedure={procedure} />;
}
