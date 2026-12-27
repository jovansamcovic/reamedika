export type Service = {
  name: string;
  /** Šta je to, u nekoliko reči. */
  note: string;
  /** Adresa opisa na starom sajtu: /usluge/<slug>/ */
  slug: string;
  /** Procedura koja već ima stranicu na novom sajtu. */
  procedure?: string;
};

export type ServiceGroup = { id: string; title: string; text: string; items: Service[] };

/** Sve usluge sa reamedika.rs/usluge (25. 12. 2026). */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "bez-hirurgije",
    title: "Bez hirurgije",
    text: "Injekcije, niti i pilinzi.",
    items: [
      { name: "Botoks", note: "Opušta mišiće koji prave bore", slug: "botoks-tretman", procedure: "botoks" },
      { name: "Hijaluronski fileri", note: "Usne, jagodice, podočnjaci, brada", slug: "hijaluronski-fileri", procedure: "hijaluronski-fileri" },
      { name: "Nehirurška korekcija nosa", note: "Ispravljanje nosa filerom", slug: "nehirurska-korekcija-nosa" },
      { name: "Kolagen stimulatori", note: "Podstiču kožu da stvara kolagen", slug: "kolagen-stimulator" },
      { name: "Lanluma", note: "Kolagen stimulator za telo", slug: "lanluma" },
      { name: "Mezoterapija", note: "Sitne injekcije hranljivih koktela", slug: "mezoterapija" },
      { name: "Biorevitalizacija", note: "Dubinska hidratacija kože", slug: "biorevitalizacija-lica" },
      { name: "PRP i Cellular Matrix", note: "Plazma iz Vaše krvi, za obnovu kože", slug: "prp-i-cellular-matrix" },
      { name: "Dermafix i peptidi", note: "Mikroiglice za pore, ožiljke i fine bore", slug: "regeneracija-dermafix-aparatom-i-peptidima" },
      { name: "Hemijski piling", note: "Obnavlja površinu kože", slug: "hemijski-piling" },
      { name: "3D mezoniti", note: "Tanke niti za čvršću kožu", slug: "3d-mezoniti" },
      { name: "Siluet Soft niti", note: "Niti koje podižu lice", slug: "siluet-soft-niti" },
      { name: "Cat eye", note: "Podizanje obrva nitima", slug: "cat-eye" },
      { name: "Super Model Look", note: "Kombinacija tretmana za konture lica", slug: "super-model-look" },
      { name: "Podmlađivanje šaka", note: "Vraća punoću i kvalitet kože šaka", slug: "podmladjivanje-saka" },
      { name: "Lipoliza", note: "Injekcije za male masne naslage", slug: "lipoliza" },
    ],
  },
  {
    id: "aparati",
    title: "Laseri i aparati",
    text: "Tretmani uređajima za kožu, dlačice i oblik tela.",
    items: [
      { name: "HydraFacial", note: "Čišćenje i hidratacija lica", slug: "hydrafacial-tretmani-regeneracije", procedure: "hydrafacial" },
      { name: "Morpheus 8", note: "Mikroiglice i radiofrekvencija", slug: "morpheus-8-antiaging-lica-i-tela", procedure: "morpheus-8" },
      { name: "Ultherapy Prime", note: "Zatezanje ultrazvukom", slug: "ultherapy-prime", procedure: "ultherapy-prime" },
      { name: "Laserska epilacija", note: "Uklanjanje dlačica laserom", slug: "laserska-epilacija", procedure: "laserska-epilacija" },
      { name: "Emsculpt Neo", note: "Manje masti, čvršći mišići", slug: "emsculpt-neo-laser", procedure: "emsculpt-neo" },
      { name: "Endolift", note: "Laserska alternativa liftingu lica", slug: "endolift" },
      { name: "Profound Matrix", note: "Mikroiglice za obnovu kože", slug: "profound-matrix" },
      { name: "Lumecca", note: "Svetlosni tretman za fleke", slug: "lumecca-laser" },
      { name: "PicoWay", note: "Uklanjanje tetovaža i pigmenta", slug: "picoway-laser" },
      { name: "Nordlys (Fraxel)", note: "Laser za obnovu kože", slug: "nordlys-laser" },
      { name: "Alma Hybrid", note: "Ožiljci i podmlađivanje kože", slug: "alma-hybrid-podmladjivanje-koze-i-lecenje-oziljaka" },
      { name: "Alma Primex", note: "Oblikovanje tela i celulit", slug: "alma-primex-preoblikovanje-tela-i-zatezanje-koze" },
      { name: "Evolve", note: "Oblikovanje tela bez hirurgije", slug: "evolve-remodeliranje-tela-bez-hirurgije" },
      { name: "Ballancer Pro", note: "Limfna drenaža", slug: "ballancer-pro-limfna-drenaza-i-detox-organizma" },
      { name: "Laserska liposukcija", note: "Topi masne naslage i zateže kožu", slug: "laserska-liposukcija" },
    ],
  },
  {
    id: "hirurgija-lica",
    title: "Hirurgija lica",
    text: "Nos, kapci, uši i zatezanje.",
    items: [
      { name: "Operacija nosa", note: "Rinoplastika", slug: "operacija-nosa" },
      { name: "Operacija kapaka", note: "Blefaroplastika", slug: "blefaroplastika", procedure: "operacija-kapaka" },
      { name: "Operacija ušiju", note: "Korekcija klempavih ušiju", slug: "operacija-usiju" },
      { name: "Lifting lica", note: "Hirurško zatezanje lica", slug: "lifting-lica" },
      { name: "Lifting vrata", note: "Hirurško zatezanje vrata", slug: "lifting-vrata" },
    ],
  },
  {
    id: "hirurgija-tela",
    title: "Hirurgija tela",
    text: "Grudi, stomak, nadlaktice i masne naslage.",
    items: [
      { name: "Povećanje grudi", note: "Ugradnja implantata", slug: "povecanje-grudi" },
      { name: "Smanjivanje grudi", note: "Redukcija grudi", slug: "smanjivanje-grudi" },
      { name: "Podizanje grudi", note: "Vraća grudima položaj", slug: "podizanje-grudi" },
      { name: "Liposukcija", note: "Uklanjanje masnih naslaga", slug: "liposukcija" },
      { name: "Zatezanje stomaka", note: "Abdominoplastika", slug: "abdominoplastika" },
      { name: "Zatezanje nadlaktica", note: "Brahioplastika", slug: "brahioplastika" },
      { name: "Zadnjica", note: "Oblikovanje zadnjice", slug: "zadnjica" },
      { name: "Uklanjanje promena na koži", note: "Manje izrasline i promene", slug: "uklanjanje-manjih-promena-na-kozi" },
    ],
  },
];
