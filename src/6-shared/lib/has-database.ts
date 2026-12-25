import "server-only";

/**
 * Bez DATABASE_URL (prvo pokretanje, probni deploy) sajt prikazuje početni sadržaj iz koda.
 * Čim je baza podešena, važi samo ono što je u njoj: greška baze se ne prikriva starim cenama.
 */
export const hasDatabase = () => Boolean(process.env.DATABASE_URL);
