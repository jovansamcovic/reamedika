"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";

import { Link, usePathname } from "@/src/i18n/navigation";
import { ORG, telHref, whatsappHref } from "@/src/6-shared/config";
import { openDialog } from "@/src/6-shared/lib/open-dialog";
import { buttonClass } from "@/src/6-shared/ui/button";

type Props = { items: { href: string; label: string }[] };

/** Meni preko celog ekrana. Ugrađeni <dialog> drži fokus unutra i zatvara se na Esc. */
export function Menu({ items }: Props) {
  const t = useTranslations("Menu");
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname().replace(/\/$/, "");
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => openDialog(dialog.current)}
        aria-haspopup="dialog"
        className="ui-up inline-flex h-full min-w-11 items-center gap-2.5 text-[14px] leading-none focus-visible:-outline-offset-2"
      >
        <span aria-hidden="true" className="grid w-[22px] gap-[5px]">
          <span className="h-[2px] bg-current" />
          <span className="h-[2px] bg-current" />
        </span>
        <span className="max-sm:sr-only">{t("open")}</span>
      </button>

      <dialog ref={dialog} tabIndex={-1} aria-label={t("title")} className="fade fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-butter text-ink">
        <div className="flex min-h-full flex-col px-5 pt-3 pb-7 sm:px-8">
          <button type="button" onClick={close} className="ui-up inline-flex min-h-11 items-center self-end text-[14px]">
            {t("close")}
          </button>
          <nav aria-label={t("title")} className="my-auto py-4">
            <ul className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="ui-title inline-block py-[7px] text-[clamp(27px,min(8.4vw,5.6vh),52px)] no-underline transition-colors hover:text-berry aria-[current]:text-berry"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={telHref(ORG.phone)} className={buttonClass()}>
              {ORG.phone}
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener" className="ui-link !text-[16px]">
              WhatsApp
            </a>
            <a href={ORG.instagram} target="_blank" rel="noopener" className="ui-link !text-[16px]">
              Instagram
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
