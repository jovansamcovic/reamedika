# reamedika.rs

Sajt Poliklinike Rea Medika: procedure, cene, lekari i ordinacije.

- **Next.js 16** (App Router, `proxy.ts` umesto `middleware.ts`)
- **React 19**, **TypeScript**
- **next-intl 4**: svi tekstovi su u `messages/sr.json`; za sada samo srpski, latinica
- **Tailwind CSS 4**: boje i font su tema u `app/(site)/globals.css`
- **Font**: Archivo Variable, hostovan lokalno u `public/fonts` (OFL, bez zahteva ka Google-u)
- **Mapa**: MapLibre GL sa besplatnim [OpenFreeMap](https://openfreemap.org) podacima, u bojama sajta. Ne treba ključ ni nalog. Dok se ne učita, ili ako ne može, prikazuje se slika mape iz `public/maps`.
- **Payload CMS 3**: procedure, cenovnik, lekari i ordinacije menjaju se na `/admin`, u istoj Next aplikaciji. Baza je Postgres (Neon), fotografije su na Vercel Blob-u.

## Pokretanje

Bez baze, za prvi pogled (početni sadržaj iz koda, bez admina):

```bash
npm install
npm run dev              # http://localhost:3000
```

Sa bazom i adminom:

```bash
cp .env.example .env     # upisati DATABASE_URL i PAYLOAD_SECRET
npm run payload migrate  # napravi tabele
npm run seed             # početni sadržaj, samo u prazne kolekcije
npm run dev              # admin na http://localhost:3000/admin
```

Provere: `npm run lint`, `npm run typecheck`, `npm run build`.

## Sadržaj (Payload CMS)

- **Procedure** (`cms/collections/procedures.ts`): cene, trajanje, koraci, rezultat, pitanja, fotografije. Imaju nacrt i objavljivanje; sajt prikazuje samo objavljene.
- **Cenovnik**, **Lekari**, **Ordinacije**: redosled na sajtu određuje polje *Redosled*.
- **Ordinacije** imaju tačku na mapi (lepi se iz Google mapa); klik na mapu otvara putanju. **Lekari** imaju link ka biografiji.
- **Usluge, edukacije, mediji, galerija, utisci, česta pitanja i spisak tekstova** menjaju se u kodu: `src/5-entities/*/model/data.ts`.
- **Tekstovi sa starog sajta** (članci, opisi većine usluga, celi albumi, biografije) još su tamo i na njih se linkuje. Pre nego što novi sajt preuzme domen, treba ih preseliti, ili stari sajt prebaciti na poddomen i upisati ga u `NEXT_PUBLIC_OLD_SITE_URL` (biografije se menjaju u adminu).
- **Pitanja i utisci** se šalju kroz WhatsApp; sajt ih ne čuva.
- Fotografije poznatih: fajl u `public/photos/poznati`, pa `photo` u `src/5-entities/testimonial/model/data.ts`. Dok je nema, stoji silueta.
- Na početnu izlaze samo utisci koji imaju `theme` (stav u dve-tri reči). Tvrdnje o podmlađivanju tu namerno ne stoje.
- **Kome ne odgovara**, **Posle tretmana** i **Zovite odmah** su polja procedure u adminu. Upisuje ih lekar; prazno polje se na stranici ne prikazuje.
- *Vrsta* procedure određuje ko se prikazuje na njenoj stranici. *Hirurgija* ima stranicu, ali nije u izboru na početnoj.
- Zakazivanje čita radno vreme ordinacije iz teksta oblika `Pon–pet 9–21 h, sub 9–15 h`. Kad je tekst drugačiji, svi termini ostaju slobodni.
- Poruke u crnoj traci su u `messages/sr.json`, `Ticker.messages`.
- Portret lekara je polje *Portret* u adminu; dok je prazno, koristi se `public/photos/lekari`.
- Grupna fotografija lekara na `/o-nama/` su dva sloja istog kadra, `lekari-pozadina.webp` i `lekari-napred.webp` (isečeni lekari), sa naslovom između. Menjaju se zajedno, u kodu.
- Posle izmene stranice se osvežavaju same (`cms/hooks/revalidate.ts`), bez novog deploy-a.
- Kad je `DATABASE_URL` podešen, sajt čita **samo** bazu. Podaci u `src/5-entities/*/model/data.ts` su početni sadržaj.
- Cene na stranici procedure i u cenovniku su odvojeni unosi: kad se cena menja, menja se na oba mesta.
- Nova procedura dok nema svoj crtež dobija veliku ikonicu. Crteži su u `src/3-widgets/procedure-explorer/ui/drawings`.
- **Promena šeme**: izmeniti kolekciju, pa `npm run payload migrate:create ime-izmene` i `npm run generate`.

### Postavljanje na Vercel (jednom)

1. Storage → Neon: integracija sama dodaje `DATABASE_URL`.
2. Storage → Blob: povezati sa projektom (dodaje `BLOB_READ_WRITE_TOKEN`).
3. Environment Variables: `PAYLOAD_SECRET` (`openssl rand -hex 32`).
4. Deploy. `npm run ci` (vidi `vercel.json`) primeni migracije, popuni prazne kolekcije i izgradi sajt.
5. **Odmah** otvoriti `/admin` i napraviti prvi nalog: dok ga nema, može ga napraviti bilo ko.

## Promenljive okruženja

| Promenljiva | Opis |
| --- | --- |
| `DATABASE_URL` | Postgres (Neon). Bez njega sajt prikazuje početni sadržaj iz koda. |
| `PAYLOAD_SECRET` | Tajni ključ za Payload. Obavezan uz bazu. |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob. Bez njega fotografije idu u lokalni `media/` (samo za razvoj). |
| `NEXT_PUBLIC_SITE_URL` | Pun URL sajta. Podrazumevano `https://reamedika.rs`. |
| `NEXT_PUBLIC_OLD_SITE_URL` | Adresa starog sajta, dok se tekstovi ne presele. Podrazumevano `https://reamedika.rs`. |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Kod za Google Search Console, opciono. |

## Stranice

| Ruta | Sadržaj |
| --- | --- |
| `/` | Izbor procedure; za izabranu sve u jednom ekranu na klik: cene, kako se radi, ko radi, kome ne odgovara, rezultat, pitanja. Zatim lekari po imenu, utisci, grupe usluga, česta pitanja, blog, pitanje lekaru i ordinacije sa mapom. |
| `/usluge/` | Sve usluge po grupama, sa pretragom |
| `/o-nama/` | Priča klinike i stručni tim sa portretima |
| `/edukacije/` | Šest kurseva za lekare i stomatologe |
| `/mediji/`, `/galerija/`, `/vasi-utisci/`, `/blog/` | Gostovanja, prostor i događaji, utisci, spisak tekstova |
| `/kontakt/` | Ordinacije sa mapom i pitanje lekaru |
| `/procedure/[slug]/` | Sve o jednoj proceduri, otvoreno: za čitanje, deljenje i pretraživače |
| `/zakazivanje/` | Šta, gde i kada, pa cena pregleda, tok i priprema. Hirurgija ide preko telefona, ostalo preko WhatsApp-a. `?za=hirurgija` otvara izabranu hirurgiju. |
| `/cenovnik/` | Cenovnik po grupama koje se otvaraju na klik, sa pretragom koja radi i bez kvačica |
| `/admin` | Payload admin |

Stare adrese `/usluge/...` za osam procedura trajno vode na nove (`next.config.ts`).

## Struktura

```
app/(site)       rute sajta            app/(payload)   admin i API
cms/             kolekcije, migracije, početni unos
messages/        svi tekstovi
src/2-pages      sastav strana         src/3-widgets   celine strane
src/4-features   header, footer        src/5-entities  procedure, lekari, ordinacije, cene
src/6-shared     dugmad, ikonice, SEO, konfiguracija
```

Sloj uvozi samo iz slojeva ispod sebe.

## Pre puštanja u rad

Sadržaj je preuzet sa reamedika.rs 25. 12. 2026. Klinika treba da potvrdi:

- **Ko izvodi koju proceduru** (`performedBy`, `performedText`, `kind`): na starom sajtu piše samo za botoks (lekari specijalisti) i kapke (hirurg). Ostalo je pretpostavka.
- **„Zovite odmah“** kod botoksa i kapaka i stavka o lekovima protiv zgrušavanja: nisu sa starog sajta, lekar treba da ih odobri.
- **Kontraindikacije** za HydraFacial, Morpheus 8, Ultherapy i Emsculpt Neo: na starom sajtu ih nema, upisuje ih lekar.
- **Hirurgija po ordinacijama**: pregled i operacije na Voždovcu, razgovor u TC Galerija i u Novom Sadu. Za Podgoricu ne piše.
- **Cene**: cenovnik je izvod, ne ceo.
- **Emsculpt**: ciklus od 4 tretmana u opisu, a paket od 6 u cenovniku.
- **Laserska epilacija**: kada se obrijati pre tretmana, na starom sajtu nije isto na svim mestima.
- **Fotografije**: originali u punoj veličini, pisana saglasnost za pre/posle i lica pacijenata, licenca za naslovnu fotografiju.
- **Tekst „Ništa ne morate“**: napisan je za ovaj sajt, nije sa starog.
- **Biografije lekara** vode na `reamedika.rs/o-nama/...` starog sajta. Kad novi sajt preuzme domen, te strane nestaju: preneti ih ili promeniti linkove.
- **Podgorica**: tačka na mapi je sredina ulice, ne broj 26.
- **Stare adrese**: preusmeriti i ostale stranice starog sajta.
