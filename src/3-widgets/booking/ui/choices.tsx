import type { ReactNode } from "react";

type StepProps = { title: string; children: ReactNode };

export function Step({ title, children }: StepProps) {
  return (
    <section>
      <h2 className="ui-title mb-3.5 text-[22px] !tracking-[-0.02em]">{title}</h2>
      {children}
    </section>
  );
}

const TILE =
  "flex flex-col gap-1.5 bg-white px-3 pt-3.5 pb-4 text-left text-[15px] leading-[1.35] transition-colors hover:bg-mist focus-visible:-outline-offset-4 aria-pressed:bg-ink aria-pressed:text-white sm:px-4 sm:pt-[18px] sm:pb-5";

/** Četiri polja u jednom okviru; na telefonu dva po dva. */
export function Tiles({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-px border border-ink bg-ink xl:grid-cols-4">
      {children}
    </div>
  );
}

type TileProps = { title: string; selected: boolean; onPick: () => void; icon?: ReactNode; children: ReactNode };

export function Tile({ title, selected, onPick, icon, children }: TileProps) {
  return (
    <button type="button" onClick={onPick} aria-pressed={selected} className={TILE}>
      {icon}
      <span className="text-[17px] leading-tight font-semibold sm:text-[19px]">{title}</span>
      {children}
    </button>
  );
}

type SegmentsProps<T extends string> = {
  label: string;
  items: { id: T; open: boolean }[];
  selected: T;
  text: (id: T) => string;
  onPick: (id: T) => void;
};

/** Izbor u nizu; ono kada ordinacija ne radi je precrtano. */
export function Segments<T extends string>({ label, items, selected, text, onPick }: SegmentsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex gap-px border border-ink bg-ink max-sm:w-full">
      {items.map(({ id, open }) => (
        <button
          key={id}
          type="button"
          disabled={!open}
          onClick={() => onPick(id)}
          aria-pressed={id === selected}
          className="min-h-[50px] flex-auto bg-white px-1.5 text-center text-[15px] transition-colors enabled:hover:bg-mist focus-visible:-outline-offset-4 disabled:cursor-not-allowed disabled:text-[#767676] disabled:line-through aria-pressed:bg-ink aria-pressed:text-white aria-pressed:enabled:hover:bg-ink sm:px-[18px] sm:text-[16px]"
        >
          {text(id)}
        </button>
      ))}
    </div>
  );
}
