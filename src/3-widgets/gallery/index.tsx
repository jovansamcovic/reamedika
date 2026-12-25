"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { EVENTS, ROOMS } from "@/src/5-entities/album";
import { oldSite } from "@/src/6-shared/config";
import { openDialog } from "@/src/6-shared/lib/open-dialog";

const PHOTOS = ROOMS.flatMap((room) => room.photos);

/** Ordinacije kao mreža fotografija (klik uvećava), događaji kao spisak albuma. */
export function Gallery() {
  const t = useTranslations("Gallery");
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const photo = PHOTOS[current];

  const open = (src: string) => {
    setCurrent(PHOTOS.findIndex((item) => item.src === src));
    openDialog(dialog.current);
  };
  const step = (by: number) => setCurrent((index) => (index + by + PHOTOS.length) % PHOTOS.length);

  return (
    <>
      {ROOMS.map((room) => (
        <section key={room.title} aria-label={room.title}>
          <div className="flex min-h-14 items-baseline justify-between gap-4 px-4 py-3 md:px-6">
            <h2 className="ui-title text-[clamp(28px,3.3vw,48px)]">{room.title}</h2>
            <a href={oldSite(room.path)} target="_blank" rel="noopener" className="ui-link">
              {t("whole")}
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-[3px] sm:grid-cols-6">
            {room.photos.map((item, index) => (
              // Prva fotografija je velika, ostale su u manjim poljima.
              <li key={item.src} className={index === 0 ? "col-span-2 sm:col-span-4 sm:row-span-2" : room.photos.length % 2 === 0 ? "max-sm:last:col-span-2 sm:col-span-2" : "sm:col-span-2"}>
                <button type="button" onClick={() => open(item.src)} aria-label={t("open", { alt: item.alt })} className="group relative block aspect-[3/2] h-full w-full overflow-hidden focus-visible:-outline-offset-2">
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes={index === 0 ? "(min-width: 641px) 67vw, 100vw" : "(min-width: 641px) 34vw, 50vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="dogadjaji" className="mt-12">
        <h2 id="dogadjaji" className="ui-title px-4 py-3 text-[clamp(28px,3.3vw,48px)] md:px-6">
          {t("events")}
        </h2>
        <ul className="border-t border-line">
          {EVENTS.map((event) => (
            <li key={event.path} className="border-b border-line">
              <a
                href={oldSite(event.path)}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-4 px-4 py-3 no-underline transition-colors hover:bg-butter focus-visible:-outline-offset-2 sm:gap-7 md:px-6"
              >
                <Image src={event.cover.src} alt="" width={180} height={123} sizes="180px" className="aspect-[3/2] w-[112px] flex-none object-cover sm:w-[180px]" />
                <span>
                  <span className="block text-[clamp(18px,2vw,27px)] leading-tight">{event.title}</span>
                  <span className="mt-1 block text-[15px] text-ash">{event.note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={dialog}
        tabIndex={-1}
        aria-label={t("photo")}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink text-white"
      >
        <div className="flex h-full flex-col">
          <button type="button" onClick={() => dialog.current?.close()} className="ui-up min-h-14 self-end px-5 text-[14px] focus-visible:-outline-offset-4">
            {t("close")}
          </button>
          <div className="relative min-h-0 flex-1">
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" className="fade object-contain" />
          </div>
          <div className="flex min-h-[76px] items-center justify-between gap-4 px-5">
            <button type="button" onClick={() => step(-1)} className="ui-up min-h-11 text-[14px]">
              {t("previous")}
            </button>
            <p aria-live="polite" className="text-center text-[15px]">
              {photo.alt}
            </p>
            <button type="button" onClick={() => step(1)} className="ui-up min-h-11 text-[14px]">
              {t("next")}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
