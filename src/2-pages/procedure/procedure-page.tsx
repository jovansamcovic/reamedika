import { getLocale, getTranslations } from "next-intl/server";

import { OtherProcedures } from "@/src/3-widgets/other-procedures";
import { ProcedureDetails } from "@/src/3-widgets/procedure-details";
import { ProcedureIntro } from "@/src/3-widgets/procedure-explorer";
import type { Procedure } from "@/src/5-entities/procedure";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";
import { breadcrumbJsonLd, faqJsonLd } from "@/src/6-shared/lib/seo";
import { JsonLd } from "@/src/6-shared/ui/json-ld";

export async function ProcedurePage({ procedure }: { procedure: Procedure }) {
  const [locale, t, all] = await Promise.all([getLocale(), getTranslations("Common"), getProcedures()]);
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
      <ProcedureDetails procedure={procedure} />
      <OtherProcedures procedures={all.filter((item) => item.slug !== procedure.slug)} />
    </>
  );
}
