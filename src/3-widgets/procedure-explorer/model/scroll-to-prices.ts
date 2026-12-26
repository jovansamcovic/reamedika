/**
 * Na telefonu je crtež iznad cena, pa klik na regiju glatko spušta stranu do njih.
 * Od 641 px cene stoje pored crteža i strana miruje. Ko je u telefonu isključio
 * animacije, prelazi odmah (scroll-behavior u globals.css).
 */
export function scrollToPrices(target: HTMLElement | null) {
  if (window.matchMedia("(min-width: 641px)").matches) return;
  target?.scrollIntoView({ block: "start" });
}
