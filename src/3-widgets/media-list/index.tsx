import { useTranslations } from "next-intl";

import { MEDIA_ITEMS } from "@/src/5-entities/media-item";

export function MediaList() {
  const t = useTranslations("MediaPage");

  return (
    <ul className="border-t border-line">
      {MEDIA_ITEMS.map((item) => (
        <li key={item.url} className="border-b border-line">
          <a
            href={item.url}
            target="_blank"
            rel="noopener"
            className="group grid gap-x-10 gap-y-2 px-4 py-6 no-underline transition-colors hover:bg-butter focus-visible:-outline-offset-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-baseline md:px-6"
          >
            <span className="flex flex-wrap items-baseline gap-x-3">
              <span className="ui-title text-[clamp(21px,2.2vw,30px)]">{item.outlet}</span>
              <span className="text-[15px] text-ash">{[item.year, item.video && t("video")].filter(Boolean).join(", ")}</span>
            </span>
            <span className="text-[clamp(18px,1.9vw,25px)] leading-snug underline-offset-4 group-hover:underline">
              {item.title}
              <span className="sr-only">, {t("newTab")}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
