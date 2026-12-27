import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * Stare adrese sa reamedika.rs trajno vode na nove, da se ne izgube linkovi sa mreža i pozicije
 * u pretrazi. Pre puštanja sajta dodati i ostale stare stranice.
 */
const OLD_ROUTES: [string, string][] = [
  ["/usluge/botoks-tretman", "/procedure/botoks/"],
  ["/usluge/hijaluronski-fileri", "/procedure/hijaluronski-fileri/"],
  ["/usluge/hydrafacial-tretmani-regeneracije", "/procedure/hydrafacial/"],
  ["/usluge/morpheus-8-antiaging-lica-i-tela", "/procedure/morpheus-8/"],
  ["/usluge/ultherapy-prime", "/procedure/ultherapy-prime/"],
  ["/usluge/laserska-epilacija", "/procedure/laserska-epilacija/"],
  ["/usluge/emsculpt-neo-laser", "/procedure/emsculpt-neo/"],
  ["/usluge/blefaroplastika", "/procedure/operacija-kapaka/"],
  ["/reamedika-blog", "/blog/"],
  ["/edukacije/:kurs", "/edukacije/"],
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    // Fotografije iz admina: Vercel Blob u produkciji, Payload API (/api/media/file/…) lokalno.
    remotePatterns: [new URL("https://*.public.blob.vercel-storage.com/**")],
    localPatterns: [{ pathname: "/api/media/file/**" }, { pathname: "/**", search: "" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Fontovi se ne menjaju: pregledač ih ne preuzima ponovo.
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      ...OLD_ROUTES.flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `${source}/`, destination, permanent: true },
      ]),
      // Privremeno: opisi ovih usluga još nisu preseljeni, pa stari linkovi vode na spisak.
      { source: "/usluge/:usluga", destination: "/usluge/", permanent: false },
    ];
  },
};

export default withPayload(withNextIntl(nextConfig), { devBundleServerPackages: false });
