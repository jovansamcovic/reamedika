import { getTranslations } from "next-intl/server";

import { ButtonLink } from "@/src/6-shared/ui/button";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section className="flex flex-col items-center gap-5 bg-butter px-6 py-[clamp(72px,16vh,160px)] text-center">
      <h1 className="ui-title text-[clamp(30px,4.4vw,60px)]">{t("title")}</h1>
      <p className="text-[18px]">{t("text")}</p>
      <ButtonLink href="/">{t("home")}</ButtonLink>
    </section>
  );
}
