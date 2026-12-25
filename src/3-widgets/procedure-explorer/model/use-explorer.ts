"use client";

import { useState } from "react";

import type { Tab } from "./tabs";

/** Šta je trenutno otvoreno: procedura, opcija u njoj (regija, količina) i kartica sa informacijama. */
export function useExplorer(count: number) {
  const [active, setActive] = useState(0);
  const [option, setOption] = useState(0);
  const [tab, setTab] = useState<Tab>("prices");

  return {
    active,
    option,
    tab,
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
    /** Klik na tačku na crtežu bira regiju i pokazuje njenu cenu. */
    pickPoint(index: number) {
      setOption(index);
      setTab("prices");
    },
  };
}
