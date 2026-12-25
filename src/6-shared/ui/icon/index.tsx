import { ICONS, isIconName } from "./paths";

export { ICONS, isIconName, type IconName } from "./paths";

type Props = { name: string; size?: number; strokeWidth?: number; className?: string };

/** Ukrasna ikonica: značenje uvek nosi tekst pored nje. */
export function Icon({ name, size = 24, strokeWidth = 2, className = "" }: Props) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={isIconName(name) ? ICONS[name] : ICONS.pregled} />
    </svg>
  );
}
