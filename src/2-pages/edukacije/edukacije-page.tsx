import { useTranslations } from "next-intl";

import { Courses } from "@/src/3-widgets/courses";
import { PageIntro } from "@/src/6-shared/ui/page-intro";

export function EdukacijePage() {
  const t = useTranslations("Education");
  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />
      <Courses />
    </>
  );
}
