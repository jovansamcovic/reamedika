import type { ComponentType } from "react";

import { Icon } from "@/src/6-shared/ui/icon";

import { BotoksDrawing } from "./botoks";
import { EmsculptDrawing } from "./emsculpt";
import { EpilacijaDrawing } from "./epilacija";
import { FileriDrawing } from "./fileri";
import { HydraFacialDrawing } from "./hydrafacial";
import { KapciDrawing } from "./kapci";
import { MorpheusDrawing } from "./morpheus";
import type { DrawingProps } from "./types";
import { UltherapyDrawing } from "./ultherapy";

/** Crtež po adresi procedure. */
const DRAWINGS: Record<string, ComponentType<DrawingProps>> = {
  botoks: BotoksDrawing,
  "hijaluronski-fileri": FileriDrawing,
  hydrafacial: HydraFacialDrawing,
  "morpheus-8": MorpheusDrawing,
  "ultherapy-prime": UltherapyDrawing,
  "laserska-epilacija": EpilacijaDrawing,
  "emsculpt-neo": EmsculptDrawing,
  "operacija-kapaka": KapciDrawing,
};

/** Procedure čiji crtež ima tačke za klik. */
export const isClickable = (slug: string) => slug === "botoks";

type Props = DrawingProps & { slug: string; icon: string };

/** Crtež procedure; nova procedura iz admina, dok nema svoj crtež, dobija veliku ikonicu. */
export function ProcedureDrawing({ slug, icon, ...props }: Props) {
  const Drawing = DRAWINGS[slug];
  return Drawing ? <Drawing {...props} /> : <Icon name={icon} size={220} strokeWidth={1} />;
}
