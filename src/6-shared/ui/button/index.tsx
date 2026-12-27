import type { ComponentProps } from "react";

import { Link } from "@/src/i18n/navigation";

const VARIANTS = {
  dark: "bg-ink text-white hover:bg-berry",
  light: "bg-white text-ink hover:bg-ink hover:text-white",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  mist: "bg-mist text-ink hover:bg-ink hover:text-white",
} as const;

type Variant = keyof typeof VARIANTS;

export const buttonClass = (variant: Variant = "dark", extra = "") =>
  [
    "ui-up inline-flex min-h-11 items-center justify-center rounded-[4px] px-7 text-[14px] font-medium whitespace-nowrap no-underline transition-colors",
    VARIANTS[variant],
    extra,
  ].join(" ");

type Props = ComponentProps<typeof Link> & { variant?: Variant };

/** Dugme-link unutar sajta. */
export function ButtonLink({ variant = "dark", className = "", ...props }: Props) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}
