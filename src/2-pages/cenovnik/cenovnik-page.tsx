import { getTranslations } from "next-intl/server";

import { PriceList, type PriceGroupLink } from "@/src/3-widgets/price-list";
import { getPriceGroups } from "@/src/5-entities/price/api/prices";
import { procedureForGroup } from "@/src/5-entities/procedure";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";

export async function CenovnikPage() {
  const [t, groups, procedures] = await Promise.all([getTranslations("Cenovnik"), getPriceGroups(), getProcedures()]);

  const linkFor = (title: string): PriceGroupLink => {
    const procedure = procedureForGroup(procedures, title);
    if (procedure) return { href: `/procedure/${procedure.slug}`, label: t("about", { name: procedure.name }) };
    return { href: title === "Hirurgija" ? "/zakazivanje?za=hirurgija" : "/zakazivanje", label: t("book") };
  };
  return <PriceList groups={groups} links={Object.fromEntries(groups.map(({ title }) => [title, linkFor(title)]))} />;
}
