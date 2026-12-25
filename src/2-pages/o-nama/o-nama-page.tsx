import { useTranslations } from "next-intl";

import { About } from "@/src/3-widgets/about";
import { Doctors } from "@/src/3-widgets/doctors";
import type { Doctor } from "@/src/5-entities/doctor";
import { getDoctors } from "@/src/5-entities/doctor/api/doctors";

export async function ONamaPage() {
  return <Content doctors={await getDoctors()} />;
}

function Content({ doctors }: { doctors: Doctor[] }) {
  const t = useTranslations("About");
  return (
    <>
      <About />
      <Doctors doctors={doctors} title={t("team")} />
    </>
  );
}
