export type Testimonial = { name: string; role: string; summary: string };

/**
 * Utisci sa reamedika.rs/vasi-utisci, prepričani u trećem licu (zato bez navodnika).
 * Ako klinika želi pune izjave, uneti ih od reči do reči i tek tada staviti navodnike.
 */
export const TESTIMONIALS: Testimonial[] = [
  { name: "Milan Marić", role: "glumac", summary: "Smatra da je najvažnije biti zadovoljan svojim izgledom, bez obzira na trendove. Ako nešto ipak želite da promenite, savetuje da to bude sa ljudima koji imaju znanje i iskustvo." },
  { name: "Anastasija Ražnatović", role: "pevačica", summary: "Nega kože joj je među prvim prioritetima, zbog zdravlja i zbog posla. „Samo mic“ u Rei zove svojom tajnom prirodnog izgleda." },
  { name: "Ana Nikolić", role: "pevačica", summary: "Zahvaljuje dr Kristini Davidović i klinici i kaže da zbog njih izgleda kao da joj je osamnaest." },
  { name: "Katarina Kolozeus", role: "voditeljka", summary: "Opisuje opuštenu atmosferu u kojoj nema utisak da je kod doktora, i tim koji pazi da se sa korekcijama ne pretera." },
  { name: "Ljuba Perućica", role: "pevač", summary: "Misli da je svako lep na svoj način i da uz iskusnog lekara i mala promena ume da vrati osmeh." },
  { name: "Katarina Živković", role: "pevačica", summary: "Došla je po preporuci prijatelja, a posle prvog tretmana odlučila da nega lica i tela ostane u rukama ovog tima." },
  { name: "Dragica Zlatić", role: "pevačica", summary: "Izdvaja ljubazno osoblje, higijenu i kvalitet usluge. Posle tretmana joj je koža bila sveža i nahranjena." },
];
