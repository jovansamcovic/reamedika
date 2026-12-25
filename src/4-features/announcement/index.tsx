import { useTranslations } from "next-intl";

/** Crna traka sa sloganom. Isti slogan je i u naslovu strane, pa je čitači ekrana preskaču. */
export function Announcement() {
  const t = useTranslations("Announcement");
  const texts = Array.from({ length: 4 }, () => [t("first"), t("second")]).flat();

  return (
    <div aria-hidden="true" className="flex h-[38px] items-center overflow-hidden bg-ink text-[14px] whitespace-nowrap text-white">
      {/* Dva ista niza jedan za drugim: kad prvi izađe, drugi je tačno na njegovom mestu. */}
      {[0, 1].map((copy) => (
        <div key={copy} className="marquee flex flex-none">
          {texts.map((text, index) => (
            <span key={index} className="w-[440px] flex-none text-center">
              {text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
