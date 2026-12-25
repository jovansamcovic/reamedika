import { useTranslations } from "next-intl";

import { Gallery } from "@/src/3-widgets/gallery";
import { PageIntro } from "@/src/6-shared/ui/page-intro";

export function GalerijaPage() {
  const t = useTranslations("Gallery");
  return (
    <>
      <PageIntro title={t("title")} />
      <Gallery />
    </>
  );
}
