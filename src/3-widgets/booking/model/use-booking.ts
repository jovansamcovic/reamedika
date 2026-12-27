"use client";

import { useState } from "react";

import type { Clinic } from "@/src/5-entities/clinic";

import { isOpen } from "./availability";
import { DAYS, PARTS, type Day, type Part, type Topic } from "./options";

type Choice = { topic: Topic; clinic: number; day: Day; part: Part };

/** Hirurgija vodi u ordinaciju gde hirurg pregleda; ostalo ostaje gde je bilo. */
const clinicFor = (topic: Topic, clinics: Clinic[], current: number) => {
  if (topic !== "surgery") return current;
  const index = clinics.findIndex(({ surgery }) => surgery === "full");
  return index < 0 ? current : index;
};

/** Dan ili deo dana kada izabrana ordinacija ne radi zamenjuje se prvim u kom radi. */
function fit(choice: Choice, clinics: Clinic[]): Choice {
  const clinic = clinics[choice.clinic];
  const day = isOpen(clinic, choice.day) ? choice.day : "asap";
  if (isOpen(clinic, day, choice.part)) return { ...choice, day };
  const part = PARTS.find((item) => item === "afternoon" && isOpen(clinic, day, item)) ?? PARTS.find((item) => isOpen(clinic, day, item));
  return { ...choice, day, part: part ?? choice.part };
}

export function useBooking(clinics: Clinic[], initialTopic: Topic) {
  const [choice, setChoice] = useState<Choice>(() =>
    fit({ topic: initialTopic, clinic: clinicFor(initialTopic, clinics, 0), day: "asap", part: "afternoon" }, clinics),
  );
  const change = (next: Partial<Choice>) => setChoice((current) => fit({ ...current, ...next }, clinics));
  const clinic = clinics[choice.clinic];

  return {
    ...choice,
    clinic,
    clinicIndex: choice.clinic,
    days: DAYS.map((id) => ({ id, open: isOpen(clinic, id) })),
    parts: PARTS.map((id) => ({ id, open: isOpen(clinic, choice.day, id) })),
    pickTopic: (topic: Topic) => change({ topic, clinic: clinicFor(topic, clinics, choice.clinic) }),
    pickClinic: (index: number) => change({ clinic: index }),
    pickDay: (day: Day) => change({ day }),
    pickPart: (part: Part) => change({ part }),
  };
}
