import type { Procedure } from "../model/types";

type Photos = Pick<Procedure, "photo" | "photoFit" | "before" | "after">;

const photo = (slug: string, alt: string) => ({ url: `/photos/${slug}.webp`, alt });

const pair = (slug: string) => ({
  before: { url: `/photos/${slug}-pre.webp`, alt: "Pre tretmana" },
  after: { url: `/photos/${slug}-posle.webp`, alt: "Posle tretmana" },
});

const NONE = { before: null, after: null };

const PHOTOS: Record<string, Photos> = {
  botoks: { photo: photo("botoks", "Lekarka procenjuje lice pacijentkinje"), photoFit: "cover", ...pair("botoks") },
  "hijaluronski-fileri": {
    photo: photo("hijaluronski-fileri", "Lekar daje injekciju filera pacijentkinji"),
    photoFit: "contain",
    ...pair("hijaluronski-fileri"),
  },
  hydrafacial: { photo: photo("hydrafacial", "HydraFacial nastavak na obrazu"), photoFit: "cover", ...pair("hydrafacial") },
  "morpheus-8": { photo: photo("morpheus-8", "Terapeutkinja radi Morpheus 8 na licu pacijentkinje"), photoFit: "contain", ...NONE },
  "ultherapy-prime": { photo: photo("ultherapy-prime", "Ultherapy tretman sa prikazom na ekranu"), photoFit: "contain", ...NONE },
  "laserska-epilacija": { photo: photo("laserska-epilacija", "Terapeutkinja sa laserom za epilaciju"), photoFit: "contain", ...NONE },
  "emsculpt-neo": { photo: photo("emsculpt-neo", "Terapeutkinja sa Emsculpt Neo aplikatorom"), photoFit: "contain", ...NONE },
};

/** Fotografije iz public/photos, dok urednik u adminu ne postavi druge. */
export const defaultPhotos = (slug: string): Photos => PHOTOS[slug] ?? { photo: null, photoFit: "contain", ...NONE };
