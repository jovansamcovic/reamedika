export const TABS = ["prices", "facts", "steps", "team", "result", "faq"] as const;

export type Tab = (typeof TABS)[number];
