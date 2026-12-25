export type MediaItem = { outlet: string; title: string; url: string; year?: number; video?: boolean };

/** Gostovanja i članci sa reamedika.rs/mediji, istim redom. */
export const MEDIA_ITEMS: MediaItem[] = [
  { outlet: "Spotlight Podcast", year: 2026, video: true, title: "Đavo krije iskušenja u naizgled dobrim ponudama", url: "https://www.youtube.com/watch?v=vhbEGnkpwrE" },
  { outlet: "NIN", year: 2025, title: "Luksuzni standard u estetskoj medicini, antiejdžingu i hirurgiji", url: "https://www.nin.rs/biznis-klub/lifestyle/91135/dr-kristina-davidovic-luksuzni-standard-u-estetskoj-medicini-antiejdzingu-i-hirurgiji" },
  { outlet: "Blic Zdravlje", year: 2025, title: "Internacionalni SESIAM kongres: najnovije inovacije u estetskoj medicini u Beogradu", url: "https://www.blic.rs/zdravlje/internacionalni-sesiam-kongres-najnovije-inovacije-u-estetskoj-medicini-u-beogradu/fyemcgg" },
  { outlet: "Easy Life", year: 2025, title: "Intervju o radiologiji, estetskoj medicini i antiejdžingu", url: "https://easylife.rs/intervju-dr-kristina-davidovic/" },
  { outlet: "Spotlight Podcast", year: 2024, video: true, title: "Zašto uspešni ljudi (ne)znaju za odmor?", url: "https://www.youtube.com/watch?v=vabo0QetoFU" },
  { outlet: "Blic Biznis", year: 2022, title: "Biznis i medicina su mi u krvi", url: "https://www.blic.rs/biznis/dr-kristina-davidovic/16wgq70" },
  { outlet: "DDL", title: "Sve što bi trebalo da znate o estetskoj medicini", url: "https://ddl.rs/intervjui/pitali-smo-najtrazeniju-doktorku-za-antiejdzing-u-srbiji-sve-sto-bi-trebalo-da-znate-o-estetskoj-medicini/" },
  { outlet: "Blic Žena", title: "Počeo kongres svetskih lidera estetske i antiejdž medicine u Beogradu", url: "https://zena.blic.rs/lepota/poceo-kongres-najboljih-svetskih-lidera-estetske-i-antiejdz-medicine-u-beogradu/8b01s51" },
  { outlet: "Večernje novosti", title: "Naši uspešni mladi ljudi koji grade svoju i budućnost zemlje", url: "https://www.novosti.rs/vesti/naslovna/reportaze/aktuelno.293.html:766265-ONI-SU-OSTALI-U-SRBIJI-Nasi-uspesni-mladi-ljudi-koji-grade-svoju-i-buducnost-zemlje" },
];
