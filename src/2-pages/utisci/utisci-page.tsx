import { useTranslations } from "next-intl";

import { MessageForm } from "@/src/3-widgets/message-form";
import { Testimonials } from "@/src/3-widgets/testimonials";
import { PageIntro } from "@/src/6-shared/ui/page-intro";

export function UtisciPage() {
  const t = useTranslations("Testimonials");
  return (
    <>
      <PageIntro title={t("pageTitle")} lead={t("lead")} />
      <Testimonials />
      <MessageForm kind="review" />
    </>
  );
}
