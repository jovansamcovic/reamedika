export const TOPICS = [
  { id: "face", icon: "lice" },
  { id: "body", icon: "dlaka" },
  { id: "surgery", icon: "igla" },
  { id: "unsure", icon: "pregled" },
] as const;

export type Topic = (typeof TOPICS)[number]["id"];

export const DAYS = ["asap", "weekday", "saturday", "sunday"] as const;
export type Day = (typeof DAYS)[number];

export const PARTS = ["morning", "afternoon", "evening"] as const;
export type Part = (typeof PARTS)[number];

/** Vrednost iz adrese: /zakazivanje/?za=hirurgija */
export const topicFromQuery = (value: string | null): Topic => (value === "hirurgija" ? "surgery" : value === "telo" ? "body" : "face");
