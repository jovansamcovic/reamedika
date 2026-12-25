import Image from "next/image";

type Props = { src: string; alt: string; title: string; titleId: string; position?: string };

/** Fotografija preko cele polovine ekrana, sa naslovom u dnu. */
export function PhotoTile({ src, alt, title, titleId, position }: Props) {
  return (
    <div className="relative h-[86vw] overflow-hidden bg-ink sm:h-auto sm:min-h-[560px]">
      <Image src={src} alt={alt} fill sizes="(min-width: 641px) 50vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
      <div aria-hidden="true" className="absolute inset-x-0 top-[55%] bottom-0 bg-linear-to-b from-transparent to-[rgb(12_8_4/0.66)]" />
      <h2 id={titleId} className="ui-title absolute inset-x-4 bottom-5 text-[clamp(26px,2.7vw,42px)] text-white">
        {title}
      </h2>
    </div>
  );
}
