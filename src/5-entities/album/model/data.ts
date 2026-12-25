export type Photo = { src: string; alt: string };
export type Album = { title: string; path: string; photos: Photo[] };
export type EventAlbum = { title: string; note: string; path: string; cover: Photo };

const photo = (file: string, alt: string): Photo => ({ src: `/photos/galerija/${file}.webp`, alt });

/** Prostor: izbor iz albuma sa reamedika.rs/galerija. `path` vodi na ceo album na starom sajtu. */
export const ROOMS: Album[] = [
  {
    title: "Novi Sad",
    path: "/galerija/rea-medika-novi-sad/",
    photos: [
      photo("novi-sad-prijem", "Prijemni pult i čekaonica u Novom Sadu"),
      photo("novi-sad-hodnik", "Ulaz i hodnik ordinacije u Novom Sadu"),
      photo("novi-sad-stolica", "Soba za tretmane sa belom stolicom"),
      photo("novi-sad-razgovor", "Lekarka za stolom u ordinaciji"),
      photo("novi-sad-ordinacija", "Radni sto i diplome u ordinaciji"),
      photo("novi-sad-soba-2", "Pogled kroz staklena vrata u sobu 2"),
    ],
  },
  {
    title: "Beograd",
    path: "/galerija/galerija-1/",
    photos: [
      photo("beograd-usne", "Soba za tretmane sa crvenom sofom u obliku usana"),
      photo("beograd-diplome", "Zid sa diplomama i sertifikatima"),
      photo("beograd-ordinacija", "Svetla ordinacija sa velikom mapom sveta"),
    ],
  },
];

export const EVENTS: EventAlbum[] = [
  { title: "SESIAM, prvi kongres estetske medicine", note: "Beograd, maj 2019.", path: "/galerija/sesiam-prvi-kongres/", cover: photo("sesiam-kongres", "Bina prvog SESIAM kongresa u Beogradu") },
  { title: "SESIAM botoks edukacija", note: "Predavanje za lekare", path: "/galerija/sesiam-botox-edukacija/", cover: photo("botox-edukacija", "Predavačica sa mikrofonom i knjigom iz anatomije") },
  { title: "Prvi Oskar Srbije", note: "2019.", path: "/galerija/prvi-oskar-srbije-2019/", cover: photo("oskar-2019", "Tim klinike na dodeli nagrada") },
  { title: "Prvi rođendan, maskenbal", note: "Proslava klinike", path: "/galerija/prvi-rodjendan-maskenbal/", cover: photo("rodjendan", "Gošće pod maskama na rođendanu klinike") },
  { title: "Svečano otvaranje", note: "2018.", path: "/galerija/svecano-otvaranje/", cover: photo("otvaranje-2018", "Presecanje crvene trake na otvaranju") },
];
