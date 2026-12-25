import { useTranslations } from "next-intl";

import { Clinics } from "@/src/3-widgets/clinics";
import { MessageForm } from "@/src/3-widgets/message-form";
import type { Clinic } from "@/src/5-entities/clinic";
import { getClinics } from "@/src/5-entities/clinic/api/clinics";
import { PageIntro } from "@/src/6-shared/ui/page-intro";

export async function KontaktPage() {
  return <Content clinics={await getClinics()} />;
}

function Content({ clinics }: { clinics: Clinic[] }) {
  const t = useTranslations("Contact");
  return (
    <>
      <PageIntro title={t("title")} lead={t("lead")} />
      <div className="border-t border-line">
        <Clinics clinics={clinics} />
      </div>
      <MessageForm kind="question" />
    </>
  );
}
