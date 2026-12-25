import { useTranslations } from "next-intl";

import { Articles } from "@/src/3-widgets/articles";
import { PageIntro } from "@/src/6-shared/ui/page-intro";

export function BlogPage() {
  const t = useTranslations("Blog");
  return (
    <>
      <PageIntro title={t("title")} />
      <Articles />
    </>
  );
}
