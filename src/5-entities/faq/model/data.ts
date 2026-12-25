export type FaqGroup = { title: string; items: { question: string; answer: string }[] };

/** Pitanja sa početne strane reamedika.rs (svih 26), skraćena i podeljena po temama. */
export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Pre prvog dolaska",
    items: [
      { question: "Kako da znam šta mi treba?", answer: "Na pregledu lekar gleda Vaše lice i kaže šta ima smisla. Nekad je dovoljan jedan tretman, a nekad se kombinuje više njih." },
      { question: "Kako da izaberem lekara?", answer: "Proverite da li je obučen za estetsku medicinu i koliko iskustva ima. Tretmani treba da se rade u registrovanoj zdravstvenoj ustanovi, a ne u kozmetičkom salonu." },
      { question: "Sa koliko godina se počinje?", answer: "Nema stroge granice. Važno je da za tretman postoji razlog, a to procenjuje lekar." },
      { question: "Da li dolaze i muškarci?", answer: "Da, sve više, i na tretmane i na operacije." },
      { question: "Mogu li odmah da se vratim obavezama?", answer: "Uglavnom da. Mogući su crvenilo, otok ili modrica, zavisno od tretmana. Lekar će Vam reći kako da negujete kožu i šta da izbegavate." },
      { question: "Po čemu se razlikuju laserska i klasična liposukcija?", answer: "Klasična se radi u opštoj anesteziji, a steznik se nosi 6 do 8 nedelja. Laserska može i u lokalnoj, oporavak je kraći, steznik se nosi oko nedelju dana, a laser usput zateže kožu." },
    ],
  },
  {
    title: "Botoks",
    items: [
      { question: "Da li je botoks bezbedan i da li lice izgleda ukočeno?", answer: "Koristi se u estetici više od 30 godina i dobro je ispitan. Kad je doza prilagođena Vašem licu, bore se ublaže, a mimika ostaje." },
      { question: "Koliko košta botoks za tri regije?", answer: "Čelo je 18.000 RSD, između obrva 12.000 RSD, a oko očiju 12.000 RSD. Kad radite više regija, plan i ukupan iznos dogovarate sa lekarom." },
      { question: "Kada počinje da deluje i koliko traje?", answer: "Prve promene se vide za 3 do 5 dana, a pun rezultat za 10 do 14 dana, kad je i kontrola. Na licu obično traje 4 do 6 meseci, a kod preteranog znojenja 6 do 12 meseci." },
      { question: "Šta je Baby Botox?", answer: "Isti preparat u manjim dozama. Namenjen je prvim, blagim borama i onima koji žele što pokretljivije čelo i obrve." },
      { question: "Koja je razlika između botoksa i filera?", answer: "Botoks opušta mišiće, pa je za čelo, mrštilicu i bore oko očiju. Fileri vraćaju volumen i oblikuju usne, jagodice i bradu. Često se kombinuju." },
      { question: "Pomaže li kod škripanja zubima i znojenja?", answer: "Da. Tretman žvačnih mišića (42.000 RSD) smanjuje stiskanje vilice i napetost. Za preterano znojenje pazuha, dlanova ili tabana cena je 42.000 do 48.000 RSD po regiji." },
    ],
  },
  {
    title: "Fileri",
    items: [
      { question: "Da li boli?", answer: "Većina ga dobro podnosi. Noviji fileri već sadrže lidokain, a po potrebi se pre tretmana stavi i anestetska krema." },
      { question: "Koliko traje efekat?", answer: "Najčešće 6 do 12 meseci, nekad i duže. Zavisi od preparata, tehnike i toga koliko ga brzo telo razgradi. Brz metabolizam i mnogo treninga ga skraćuju." },
      { question: "Hoću li izgledati prirodno?", answer: "To zavisi od lekara. Posao je da istakne ono što već imate, a ne da lice i usne izgledaju prenapumpano." },
      { question: "Mogu li se raditi podočnjaci?", answer: "Da, kao i usne, jagodice, brada i bore od nosa do usana. Da li je tretman za Vas, lekar procenjuje na pregledu." },
      { question: "Po čemu se hijaluron razlikuje od silikona?", answer: "Hijaluron se potpuno razgradi. Silikon, biopolimer i metakril ostaju trajno i često, posle nekog vremena, daju komplikacije." },
      { question: "Zašto se brendovi i cene razlikuju?", answer: "Radimo samo sa proverenim, premium brendovima. Na konsultaciji lekar kaže koji odgovara Vašem licu." },
      { question: "Šta ako sam ranije koristila drugi brend?", answer: "Najčešće nije problem, ako ranije nije bilo komplikacija. Recite lekaru kada je rađeno, čime i u kojoj količini." },
      { question: "Šta je Ellanse i po čemu je drugačiji?", answer: "Pre svega podstiče kožu da stvara kolagen, pa traje duže od hijalurona: od godinu dana do četiri godine." },
      { question: "Koja je razlika između Ellanse S i M?", answer: "Trajanje: S oko godinu dana, M oko dve." },
    ],
  },
  {
    title: "Laserska epilacija",
    items: [
      { question: "Kada se vidi prvi rezultat?", answer: "Posle prvog tretmana otpadne 20 do 30% dlačica, obično za 10 do 14 dana. Ostale rastu sporije i tanje, a sa svakim tretmanom ih je manje." },
      { question: "Kako da se pripremim?", answer: "Tri do četiri nedelje pre toga ne čupajte dlačice iz korena, ni pincetom ni voskom. Obrijte regiju 4 do 24 sata pre dolaska. Koža treba da bude čista, bez kreme, šminke i dezodoransa." },
      { question: "Koliko traje i na koliko se ponavlja?", answer: "Noge su gotove za oko 20 minuta. Telo se ponavlja na 6 do 8 nedelja, a lice na 4 do 6. Koliko Vam tretmana treba, saznaćete na besplatnoj konsultaciji." },
      { question: "Ko ne bi trebalo da je radi?", answer: "Ne radi se u trudnoći i dojenju, kod malignih bolesti, epilepsije, herpesa, u pripremi za vantelesnu oplodnju i uz lekove koji kožu čine osetljivom na svetlost. Ako je koža oštećena ili bolesna, ta regija se preskače. Uvek recite koje lekove pijete." },
      { question: "Rade li je i muškarci?", answer: "Da, najčešće leđa, ramena, grudi, stomak i vrat." },
    ],
  },
];
