export const TABS = ["prices", "steps", "team", "unsuitable", "result", "faq"] as const;

export type Tab = (typeof TABS)[number];
