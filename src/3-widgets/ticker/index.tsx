import { useTranslations } from "next-intl";

/** Crna traka sa porukama ispod naslovne fotografije; miš je zaustavlja. Čitači ekrana je preskaču. */
export function Ticker() {
  const t = useTranslations("Ticker");
  const messages = t.raw("messages") as string[];

  return (
    <div aria-hidden="true" className="group flex h-14 items-center overflow-hidden bg-ink font-ticker text-[16px] leading-none whitespace-nowrap text-white uppercase">
      {/* Isti niz tri puta: kad prvi izađe, sledeći je tačno na njegovom mestu, i na vrlo širokom ekranu. */}
      {[0, 1, 2].map((copy) => (
        <div key={copy} className="marquee flex flex-none group-hover:[animation-play-state:paused]">
          {messages.map((message) => (
            <span key={message} className="flex-none after:mx-[0.36em] after:content-['•']">
              {message}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
