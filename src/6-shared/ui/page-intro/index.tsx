/** Naslov stranice sa jednom rečenicom ispod. */
export function PageIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="px-4 pt-[clamp(28px,5vw,64px)] pb-[clamp(24px,4vw,48px)] md:px-6">
      <h1 className="ui-title text-[clamp(40px,8.4vw,120px)]">{title}</h1>
      {lead && <p className="mt-4 max-w-[34em] text-[18px] sm:text-[20px]">{lead}</p>}
    </header>
  );
}
