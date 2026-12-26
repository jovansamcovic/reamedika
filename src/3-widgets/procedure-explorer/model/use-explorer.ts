"use client";

import { useRef, useState } from "react";

import { scrollToPrices } from "./scroll-to-prices";
import type { Tab } from "./tabs";

/** Šta je trenutno otvoreno: procedura, opcija u njoj (regija, količina) i kartica sa informacijama. */
export function useExplorer(count: number) {
  const [active, setActive] = useState(0);
  const [option, setOption] = useState(0);
  const [tab, setTab] = useState<Tab>("prices");
  /** Kartice sa cenama; dovde se na telefonu spušta posle klika na regiju. */
  const details = useRef<HTMLDivElement>(null);

  return {
    active,
    option,
    tab,
    details,
    next: (active + 1) % count,
    setOption,
    setTab,
    /** Nova procedura zadržava otvorenu karticu, da se lako porede; samo pitanja kreću od cena. */
    pickProcedure(index: number) {
      setActive(index);
      setOption(0);
      setTab((current) => (current === "faq" ? "prices" : current));
      document.getElementById("procedure")?.scrollIntoView({ block: "start" });
    },
    /** Klik na tačku na crtežu bira regiju i vodi do njene cene. */
    pickPoint(index: number) {
      setOption(index);
      setTab("prices");
      scrollToPrices(details.current);
    },
  };
}
