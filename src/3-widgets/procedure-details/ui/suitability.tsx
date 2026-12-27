import { useTranslations } from "next-intl";

import { isSurgery, type Procedure } from "@/src/5-entities/procedure";

function List({ id, title, items, note, dark = false }: { id: string; title: string; items: string[]; note?: string; dark?: boolean }) {
  return (
    <section aria-labelledby={id} className={`px-4 py-11 md:px-10 md:py-[clamp(48px,6vw,88px)] ${dark ? "bg-ink text-white" : ""}`}>
      <h2 id={id} className="ui-title mb-7 text-[clamp(30px,3.7vw,54px)] !leading-none">
        {title}
      </h2>
      <ul>
        {items.map((text) => (
          <li key={text} className="border-t border-current py-[15px] text-[18px] leading-[1.35] md:text-[19px]">
            {text}
          </li>
        ))}
      </ul>
      {note && <p className="mt-5 max-w-[32em]">{note}</p>}
    </section>
  );
}

/** Za koga jeste i za koga nije, jedno pored drugog. Prazan spisak se ne prikazuje. */
export function Suitability({ procedure }: { procedure: Procedure }) {
  const t = useTranslations("Procedure");
  const { suitable, unsuitable } = procedure;
  const surgery = isSurgery(procedure);
  if (suitable.length === 0 && unsuitable.length === 0) return null;

  return (
    <div className={suitable.length > 0 && unsuitable.length > 0 ? "grid md:grid-cols-2" : ""}>
      {suitable.length > 0 && <List id="za-koga" title={t("suitable")} items={suitable} />}
      {unsuitable.length > 0 && (
        <List id="kome-ne-odgovara" title={t(surgery ? "tell" : "unsuitable")} items={unsuitable} note={t(surgery ? "tellNote" : "unsuitableNote")} dark />
      )}
    </div>
  );
}
