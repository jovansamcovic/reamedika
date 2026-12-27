import { normalize } from "@/src/6-shared/lib/normalize";

import type { Doctor } from "../model/types";

const specialtyOf = (doctor: Doctor) => normalize(doctor.specialty);

/** Lekar koji je tek na specijalizaciji upisan je kao „na specijalizaciji iz …“. */
export const isSpecialist = (doctor: Doctor) => specialtyOf(doctor).includes("specijalista");

export const isSurgeon = (doctor: Doctor) => specialtyOf(doctor).includes("specijalista plasticne hirurgije");
