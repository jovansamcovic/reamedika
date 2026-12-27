export type PriceItem = { label: string; price: string };

/** Jedna grupa u cenovniku: „Botoks“, „Hirurgija“. */
export type PriceGroup = { title: string; note: string; items: PriceItem[] };
