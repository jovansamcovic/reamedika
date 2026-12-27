export type Testimonial = {
  name: string;
  role: string;
  summary: string;
  /** Stav u dve-tri reči: „Bez preterivanja“. Na početnu izlaze samo osobe koje ga imaju. */
  theme?: string;
  /** Silueta koja stoji dok nema fotografije. */
  figure: "woman" | "man";
  /** Kvadratna fotografija, bar 1200 px, na primer "/photos/poznati/ime-prezime.webp". Samo uz saglasnost osobe. */
  photo?: string;
};

/**
 * Utisci sa reamedika.rs/vasi-utisci, prepričani u trećem licu (zato bez navodnika).
 * Ako klinika želi pune izjave, uneti ih od reči do reči i tek tada staviti navodnike.
 */
export const TESTIMONIALS: Testimonial[] = [
  { name: "Milan Marić", theme: "Zadovoljni sobom", photo: "/photos/poznati/milan-maric.webp", role: "glumac", figure: "man", summary: "Smatra da je najvažnije biti zadovoljan svojim izgledom, bez obzira na trendove. Ako nešto ipak želite da promenite, savetuje da to bude sa ljudima koji imaju znanje i iskustvo." },
  { name: "Anastasija Ražnatović", photo: "/photos/poznati/anastasija-raznatovic.webp", role: "pevačica", figure: "woman", summary: "Nega kože joj je među prvim prioritetima, zbog zdravlja i zbog posla. „Samo mic“ u Rei zove svojom tajnom prirodnog izgleda." },
  { name: "Ana Nikolić", photo: "/photos/poznati/ana-nikolic.webp", role: "pevačica", figure: "woman", summary: "Zahvaljuje dr Kristini Davidović i celoj klinici." },
  { name: "Katarina Kolozeus", theme: "Bez preterivanja", photo: "/photos/poznati/katarina-kolozeus.webp", role: "voditeljka", figure: "woman", summary: "Opisuje opuštenu atmosferu u kojoj nema utisak da je kod doktora, i tim koji pazi da se sa korekcijama ne pretera." },
  { name: "Ljuba Perućica", theme: "Dovoljno je malo", photo: "/photos/poznati/ljuba-perucica.webp", role: "pevač", figure: "man", summary: "Misli da je svako lep na svoj način i da uz iskusnog lekara i mala promena ume da vrati osmeh." },
  { name: "Katarina Živković", photo: "/photos/poznati/katarina-zivkovic.webp", role: "pevačica", figure: "woman", summary: "Došla je po preporuci prijatelja, a posle prvog tretmana odlučila da nega lica i tela ostane u rukama ovog tima." },
  { name: "Dragica Zlatić", theme: "Čisto i ljubazno", photo: "/photos/poznati/dragica-zlatic.webp", role: "pevačica", figure: "woman", summary: "Izdvaja ljubazno osoblje, higijenu i kvalitet usluge. Posle tretmana joj je koža bila sveža i nahranjena." },
];
