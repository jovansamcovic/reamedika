import { useTranslations } from "next-intl";

import { MediaList } from "@/src/3-widgets/media-list";
import { PageIntro } from "@/src/6-shared/ui/page-intro";

export function MedijiPage() {
  const t = useTranslations("MediaPage");
  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />
      <MediaList />
    </>
  );
}
