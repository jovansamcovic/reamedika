import Image from "next/image";
import { useTranslations } from "next-intl";

import type { Photo } from "@/src/5-entities/procedure";

export function BeforeAfter({ before, after }: { before: Photo; after: Photo }) {
  const t = useTranslations("Explorer");

  return (
    <div className="fade absolute inset-0 grid grid-rows-2 gap-px bg-white">
      {[
        { label: t("before"), photo: before },
        { label: t("after"), photo: after },
      ].map(({ label, photo }) => (
        <div key={label} className="relative overflow-hidden">
          <span className="ui-tag">{label}</span>
          <Image src={photo.url} alt={photo.alt || label} fill sizes="(min-width: 641px) 50vw, 100vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
