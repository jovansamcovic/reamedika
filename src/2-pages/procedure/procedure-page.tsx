import { getLocale, getTranslations } from "next-intl/server";

import { OtherProcedures } from "@/src/3-widgets/other-procedures";
import { ProcedureDetails } from "@/src/3-widgets/procedure-details";
import { ProcedureIntro } from "@/src/3-widgets/procedure-explorer";
import { getClinics } from "@/src/5-entities/clinic/api/clinics";
import { getDoctors } from "@/src/5-entities/doctor/api/doctors";
import { findPrice, SPECIALIST_EXAM } from "@/src/5-entities/price";
import { getPriceGroups } from "@/src/5-entities/price/api/prices";
import type { Procedure } from "@/src/5-entities/procedure";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";
import { breadcrumbJsonLd, faqJsonLd } from "@/src/6-shared/lib/seo";
import { JsonLd } from "@/src/6-shared/ui/json-ld";

export async function ProcedurePage({ procedure }: { procedure: Procedure }) {
  const [locale, t, all, doctors, clinics, prices] = await Promise.all([
    getLocale(),
    getTranslations("Common"),
    getProcedures(),
    getDoctors(),
    getClinics(),
    getPriceGroups(),
  ]);
  const path = `/procedure/${procedure.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: t("home"), path: "/" },
            { name: procedure.name, path },
          ]),
          ...(procedure.faq.length > 0 ? [faqJsonLd(procedure.faq)] : []),
        ]}
      />
      <ProcedureIntro procedure={procedure} />
      <ProcedureDetails procedure={procedure} doctors={doctors} clinics={clinics} examPrice={findPrice(prices, SPECIALIST_EXAM)} />
      <OtherProcedures procedures={all.filter((item) => item.slug !== procedure.slug)} />
    </>
  );
}
