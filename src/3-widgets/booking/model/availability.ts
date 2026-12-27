import { parseHours, type Clinic } from "@/src/5-entities/clinic";

import type { Day, Part } from "./options";

const WEEK: Record<Day, number[]> = {
  asap: [0, 1, 2, 3, 4, 5, 6],
  weekday: [0, 1, 2, 3, 4],
  saturday: [5],
  sunday: [6],
};

const HOURS: Record<Part, { from: number; to: number }> = {
  morning: { from: 0, to: 12 },
  afternoon: { from: 12, to: 18 },
  evening: { from: 18, to: 24 },
};

/** Da li ordinacija radi tog dana, i u tom delu dana ako je zadat. */
export function isOpen(clinic: Clinic, day: Day, part?: Part): boolean {
  const week = parseHours(clinic.hours);
  if (!week) return true;
  return WEEK[day].some((index) => {
    const hours = week[index];
    if (!hours) return false;
    return !part || (hours.from < HOURS[part].to && hours.to > HOURS[part].from);
  });
}
