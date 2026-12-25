/** Portreti iz public/photos/lekari; ime fajla je poslednji deo adrese biografije. */
const PORTRAITS = new Set([
  "kristina-davidovic",
  "aleksandra-bugarski",
  "uros-radivojcevic",
  "natasa-milosevic",
  "dr-jelena-trivkovic",
  "dr-barbara-luna-blagojevic",
  "dr-luka-joksimovic",
  "dr-andrea-jovovic",
  "dr-ugljesa-vukovic",
  "dr-mila-bogosavljevic",
]);

/** Početni portret, dok urednik u adminu ne postavi drugi. */
export function defaultPortrait(profileUrl: string): string | undefined {
  const slug = profileUrl.split("/").filter(Boolean).pop() ?? "";
  return PORTRAITS.has(slug) ? `/photos/lekari/${slug}.webp` : undefined;
}
