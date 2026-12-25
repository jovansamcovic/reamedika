"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { FAQ_GROUPS } from "@/src/5-entities/faq";

/** Česta pitanja po temama; odgovor se otvara na klik. */
export function Faq() {
  const t = useTranslations("Faq");
  const [active, setActive] = useState(0);

  return (
    <section id="pitanja" aria-labelledby="pitanja-naslov" className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 px-4 py-[clamp(48px,7vw,100px)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:px-6">
      <div>
        <h2 id="pitanja-naslov" className="ui-title text-[clamp(32px,4.4vw,64px)]">
          {t("title")}
        </h2>
        <div role="group" aria-label={t("topics")} className="ui-scroll mt-5 flex gap-1.5 max-md:-mx-4 max-md:px-4 max-md:py-1 md:flex-col md:items-start">
          {FAQ_GROUPS.map((group, index) => (
            <button
              key={group.title}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className="min-h-11 flex-none rounded-[4px] bg-mist px-4 text-left whitespace-nowrap transition-colors hover:bg-butter aria-pressed:bg-ink aria-pressed:text-white"
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      <div key={active} className="border-t border-ink">
        {FAQ_GROUPS[active].items.map((item) => (
          <details key={item.question} name="pitanja" className="ui-details">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
