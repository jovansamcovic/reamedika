import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "doctors" ADD COLUMN "profile_url" varchar;
  ALTER TABLE "clinics" ADD COLUMN "coordinates" varchar;`)

  // Baza popunjena pre ove verzije: nova polja dobijaju početne vrednosti, a specijalnost se
  // prepravlja samo ako je urednik nije menjao. U praznoj bazi ovo ne radi ništa (vidi cms/seed).
  await db.execute(sql`
  UPDATE "doctors" SET "profile_url" = v.url FROM (VALUES
    ('Doc. dr Kristina Davidović', 'radiologija, osnivačica', 'osnivačica, specijalista radiologije', 'https://reamedika.rs/o-nama/kristina-davidovic/'),
    ('Spec. dr Aleksandra Bugarski Aranitović', 'plastična hirurgija', 'specijalista plastične hirurgije', 'https://reamedika.rs/o-nama/aleksandra-bugarski/'),
    ('Ass. dr Uroš Radivojčević', 'plastična hirurgija', 'specijalista plastične hirurgije', 'https://reamedika.rs/o-nama/uros-radivojcevic/'),
    ('Spec. dr Barbara-Luna Vukić', 'dermatovenerologija', 'specijalista dermatovenerologije', 'https://reamedika.rs/o-nama/dr-barbara-luna-blagojevic/'),
    ('Spec. dr Mila Bogosavljević', 'dermatovenerologija', 'specijalista dermatovenerologije', 'https://reamedika.rs/o-nama/dr-mila-bogosavljevic/'),
    ('Spec. dr Jelena Malenković', 'radioterapija, specijalizacija iz plastične hirurgije', 'specijalista radioterapije, na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-jelena-trivkovic/'),
    ('Dr Nataša Milošević', 'specijalizacija iz dermatovenerologije', 'na specijalizaciji iz dermatovenerologije', 'https://reamedika.rs/o-nama/natasa-milosevic/'),
    ('Dr Luka Joksimović', 'specijalizacija iz plastične hirurgije', 'na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-luka-joksimovic/'),
    ('Dr Andrea Jovović', 'specijalizacija iz plastične hirurgije', 'na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-andrea-jovovic/'),
    ('Dr Uglješa Vuković', 'specijalizacija iz plastične hirurgije', 'na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-ugljesa-vukovic/')
  ) AS v(name, old, new, url) WHERE "doctors"."name" = v.name;
  UPDATE "doctors" SET "specialty" = v.new FROM (VALUES
    ('Doc. dr Kristina Davidović', 'radiologija, osnivačica', 'osnivačica, specijalista radiologije', 'https://reamedika.rs/o-nama/kristina-davidovic/'),
    ('Spec. dr Aleksandra Bugarski Aranitović', 'plastična hirurgija', 'specijalista plastične hirurgije', 'https://reamedika.rs/o-nama/aleksandra-bugarski/'),
    ('Ass. dr Uroš Radivojčević', 'plastična hirurgija', 'specijalista plastične hirurgije', 'https://reamedika.rs/o-nama/uros-radivojcevic/'),
    ('Spec. dr Barbara-Luna Vukić', 'dermatovenerologija', 'specijalista dermatovenerologije', 'https://reamedika.rs/o-nama/dr-barbara-luna-blagojevic/'),
    ('Spec. dr Mila Bogosavljević', 'dermatovenerologija', 'specijalista dermatovenerologije', 'https://reamedika.rs/o-nama/dr-mila-bogosavljevic/'),
    ('Spec. dr Jelena Malenković', 'radioterapija, specijalizacija iz plastične hirurgije', 'specijalista radioterapije, na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-jelena-trivkovic/'),
    ('Dr Nataša Milošević', 'specijalizacija iz dermatovenerologije', 'na specijalizaciji iz dermatovenerologije', 'https://reamedika.rs/o-nama/natasa-milosevic/'),
    ('Dr Luka Joksimović', 'specijalizacija iz plastične hirurgije', 'na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-luka-joksimovic/'),
    ('Dr Andrea Jovović', 'specijalizacija iz plastične hirurgije', 'na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-andrea-jovovic/'),
    ('Dr Uglješa Vuković', 'specijalizacija iz plastične hirurgije', 'na specijalizaciji iz plastične hirurgije', 'https://reamedika.rs/o-nama/dr-ugljesa-vukovic/')
  ) AS v(name, old, new, url) WHERE "doctors"."name" = v.name AND "doctors"."specialty" = v.old;
  UPDATE "clinics" SET "coordinates" = v.point FROM (VALUES
    ('Beograd, TC Galerija', '44.8029, 20.446'),
    ('Beograd, Voždovac', '44.78183, 20.4686'),
    ('Novi Sad', '45.25897, 19.84907'),
    ('Podgorica', '42.42774, 19.24693')
  ) AS v(name, point) WHERE "clinics"."name" = v.name;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "doctors" DROP COLUMN "profile_url";
  ALTER TABLE "clinics" DROP COLUMN "coordinates";`)
}
