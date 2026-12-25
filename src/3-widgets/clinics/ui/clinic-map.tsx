"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { clinicLabel, directionsUrl, type Clinic } from "@/src/5-entities/clinic";

import { brandStyle, STYLE_URL } from "../lib/map-style";
import { staticMap } from "../lib/static-map";

/** Kao tekst, jer ga prikazuju i React (na slici mape) i MapLibre (na pravoj mapi). */
const PIN = `<svg aria-hidden="true" width="58" height="74" viewBox="0 0 58 74" style="display:block;filter:drop-shadow(0 6px 8px rgb(60 40 10 / 0.28))"><path d="M29 72C15 53 3 42 3 27a26 26 0 0 1 52 0c0 15-12 26-26 45z" fill="#c4205f"/><path d="M29 14v26M16 27h26" stroke="#fff" stroke-width="5"/></svg>`;

/**
 * Mapa jedne ordinacije. Dok se prava mapa ne učita (ili ako ne može), vidi se njena slika.
 * Biblioteka se preuzima tek kad mapa dođe blizu ekrana.
 */
export function ClinicMap({ clinic }: { clinic: Clinic }) {
  const t = useTranslations("Clinics");
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const { position } = clinic;
  const url = directionsUrl(clinic);
  const picture = staticMap(clinic);
  const label = clinicLabel(clinic);

  useEffect(() => {
    const container = box.current;
    if (!container || !position) return;
    let cancelled = false;
    let cleanup = () => {};

    async function start(target: HTMLDivElement, center: { lat: number; lng: number }) {
      const [maplibregl, response] = await Promise.all([import("maplibre-gl"), fetch(STYLE_URL)]);
      if (!response.ok) throw new Error(`Stil mape: ${response.status}`);
      const style = brandStyle(await response.json());
      if (cancelled) return;

      // Worker je u public/ (vidi scripts/copy-maplibre-worker.mjs); bundler ne zna da ga nađe sam.
      maplibregl.setWorkerUrl(`/maplibre-gl-worker.mjs?v=${maplibregl.getVersion()}`);
      const map = new maplibregl.Map({
        container: target,
        style,
        center,
        zoom: 15.6,
        // Jedan prst i točkić pomeraju stranu, a ne mapu.
        cooperativeGestures: true,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
        locale: {
          "NavigationControl.ZoomIn": t("map.zoomIn"),
          "NavigationControl.ZoomOut": t("map.zoomOut"),
          "AttributionControl.ToggleAttribution": t("map.attribution"),
          "CooperativeGesturesHandler.WindowsHelpText": t("map.scrollHelp"),
          "CooperativeGesturesHandler.MacHelpText": t("map.scrollHelpMac"),
          "CooperativeGesturesHandler.MobileHelpText": t("map.touchHelp"),
        },
      });
      cleanup = () => map.remove();
      const pin = document.createElement("div");
      pin.innerHTML = PIN;
      new maplibregl.Marker({ element: pin, anchor: "bottom" }).setLngLat(center).addTo(map);
      map.touchZoomRotate.disableRotation();
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      // Levo, jer je desno dugme za Google mape.
      map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");
      map.getCanvas().style.cursor = "pointer";
      // „click“ se ne javlja posle prevlačenja, pa pomeranje mape ne otvara putanju.
      map.on("click", () => window.open(url, "_blank", "noopener"));
      // Ako pločice ne stignu, ostaje slika umesto prazne mape.
      let failed = false;
      map.on("error", () => {
        failed = true;
      });
      map.on("load", () => {
        if (!failed) setReady(true);
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Bez mreže ili WebGL-a ostaje slika mape.
        start(container, position).catch((error) => console.warn("[mapa]", error));
      },
      { rootMargin: "400px" },
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup();
    };
    // Komponenta ima `key` po ordinaciji, pa se mapa pravi jednom.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div role="region" aria-label={t("mapLabel", { name: label, address: clinic.address })} className="fade relative h-[96vw] overflow-hidden bg-[#fcf1d6] max-sm:order-first sm:h-auto sm:min-h-[420px]">
      {picture && <Image src={picture} alt="" fill sizes="(min-width: 641px) 80vw, 130vw" className="object-cover" />}
      {position && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
          <div ref={box} className="h-full w-full" />
        </div>
      )}
      {!ready && (
        <>
          {picture && (
            <span
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full"
              dangerouslySetInnerHTML={{ __html: PIN }}
            />
          )}
          <a href={url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
          {picture && <span className="absolute bottom-2 left-2.5 text-[12px] text-[#5a4e33]">© OpenStreetMap</span>}
        </>
      )}
      <a
        href={url}
        target="_blank"
        rel="noopener"
        className="ui-up absolute right-4 bottom-4 flex items-center gap-2.5 rounded-[4px] bg-ink px-[18px] py-[13px] text-[14px] leading-tight font-medium text-white no-underline transition-colors hover:bg-berry max-sm:right-3"
      >
        {t("maps")}
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.4">
          <path d="M12 36L36 12M16 12h20v20" />
        </svg>
      </a>
    </div>
  );
}
