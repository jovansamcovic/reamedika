import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_procedures_kind" AS ENUM('doctor', 'team', 'surgery');
  CREATE TYPE "public"."enum__procedures_v_version_kind" AS ENUM('doctor', 'team', 'surgery');
  CREATE TYPE "public"."enum_clinics_surgery" AS ENUM('full', 'talk', 'ask');
  ALTER TYPE "public"."enum_procedures_facts_icon" ADD VALUE 'oko' BEFORE 'odmor';
  ALTER TYPE "public"."enum_procedures_steps_icon" ADD VALUE 'oko' BEFORE 'odmor';
  ALTER TYPE "public"."enum_procedures_icon" ADD VALUE 'oko' BEFORE 'odmor';
  ALTER TYPE "public"."enum__procedures_v_version_facts_icon" ADD VALUE 'oko' BEFORE 'odmor';
  ALTER TYPE "public"."enum__procedures_v_version_steps_icon" ADD VALUE 'oko' BEFORE 'odmor';
  ALTER TYPE "public"."enum__procedures_v_version_icon" ADD VALUE 'oko' BEFORE 'odmor';
  CREATE TABLE "procedures_suitable" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "procedures_unsuitable" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "procedures_aftercare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "_procedures_v_version_suitable" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_procedures_v_version_unsuitable" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_procedures_v_version_aftercare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "procedures" ADD COLUMN "kind" "enum_procedures_kind" DEFAULT 'team';
  ALTER TABLE "procedures" ADD COLUMN "emergency" varchar;
  ALTER TABLE "_procedures_v" ADD COLUMN "version_kind" "enum__procedures_v_version_kind" DEFAULT 'team';
  ALTER TABLE "_procedures_v" ADD COLUMN "version_emergency" varchar;
  ALTER TABLE "price_groups" ADD COLUMN "note" varchar;
  ALTER TABLE "clinics" ADD COLUMN "surgery" "enum_clinics_surgery" DEFAULT 'ask' NOT NULL;
  ALTER TABLE "procedures_suitable" ADD CONSTRAINT "procedures_suitable_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."procedures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "procedures_unsuitable" ADD CONSTRAINT "procedures_unsuitable_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."procedures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "procedures_aftercare" ADD CONSTRAINT "procedures_aftercare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."procedures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_procedures_v_version_suitable" ADD CONSTRAINT "_procedures_v_version_suitable_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_procedures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_procedures_v_version_unsuitable" ADD CONSTRAINT "_procedures_v_version_unsuitable_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_procedures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_procedures_v_version_aftercare" ADD CONSTRAINT "_procedures_v_version_aftercare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_procedures_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "procedures_suitable_order_idx" ON "procedures_suitable" USING btree ("_order");
  CREATE INDEX "procedures_suitable_parent_id_idx" ON "procedures_suitable" USING btree ("_parent_id");
  CREATE INDEX "procedures_unsuitable_order_idx" ON "procedures_unsuitable" USING btree ("_order");
  CREATE INDEX "procedures_unsuitable_parent_id_idx" ON "procedures_unsuitable" USING btree ("_parent_id");
  CREATE INDEX "procedures_aftercare_order_idx" ON "procedures_aftercare" USING btree ("_order");
  CREATE INDEX "procedures_aftercare_parent_id_idx" ON "procedures_aftercare" USING btree ("_parent_id");
  CREATE INDEX "_procedures_v_version_suitable_order_idx" ON "_procedures_v_version_suitable" USING btree ("_order");
  CREATE INDEX "_procedures_v_version_suitable_parent_id_idx" ON "_procedures_v_version_suitable" USING btree ("_parent_id");
  CREATE INDEX "_procedures_v_version_unsuitable_order_idx" ON "_procedures_v_version_unsuitable" USING btree ("_order");
  CREATE INDEX "_procedures_v_version_unsuitable_parent_id_idx" ON "_procedures_v_version_unsuitable" USING btree ("_parent_id");
  CREATE INDEX "_procedures_v_version_aftercare_order_idx" ON "_procedures_v_version_aftercare" USING btree ("_order");
  CREATE INDEX "_procedures_v_version_aftercare_parent_id_idx" ON "_procedures_v_version_aftercare" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "procedures_suitable" CASCADE;
  DROP TABLE "procedures_unsuitable" CASCADE;
  DROP TABLE "procedures_aftercare" CASCADE;
  DROP TABLE "_procedures_v_version_suitable" CASCADE;
  DROP TABLE "_procedures_v_version_unsuitable" CASCADE;
  DROP TABLE "_procedures_v_version_aftercare" CASCADE;
  ALTER TABLE "procedures_facts" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "procedures_facts" ALTER COLUMN "icon" SET DEFAULT 'pregled'::text;
  DROP TYPE "public"."enum_procedures_facts_icon";
  CREATE TYPE "public"."enum_procedures_facts_icon" AS ENUM('pregled', 'kap', 'krema', 'igla', 'kontrola', 'sat', 'mikro', 'rf', 'kolagen', 'brijac', 'laser', 'ekran', 'coil', 'voda', 'vakuum', 'lice', 'usne', 'fokus', 'dlaka', 'odmor', 'sjaj', 'krug', 'telefon');
  ALTER TABLE "procedures_facts" ALTER COLUMN "icon" SET DEFAULT 'pregled'::"public"."enum_procedures_facts_icon";
  ALTER TABLE "procedures_facts" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_procedures_facts_icon" USING "icon"::"public"."enum_procedures_facts_icon";
  ALTER TABLE "procedures_steps" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "procedures_steps" ALTER COLUMN "icon" SET DEFAULT 'pregled'::text;
  DROP TYPE "public"."enum_procedures_steps_icon";
  CREATE TYPE "public"."enum_procedures_steps_icon" AS ENUM('pregled', 'kap', 'krema', 'igla', 'kontrola', 'sat', 'mikro', 'rf', 'kolagen', 'brijac', 'laser', 'ekran', 'coil', 'voda', 'vakuum', 'lice', 'usne', 'fokus', 'dlaka', 'odmor', 'sjaj', 'krug', 'telefon');
  ALTER TABLE "procedures_steps" ALTER COLUMN "icon" SET DEFAULT 'pregled'::"public"."enum_procedures_steps_icon";
  ALTER TABLE "procedures_steps" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_procedures_steps_icon" USING "icon"::"public"."enum_procedures_steps_icon";
  ALTER TABLE "procedures" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "procedures" ALTER COLUMN "icon" SET DEFAULT 'pregled'::text;
  DROP TYPE "public"."enum_procedures_icon";
  CREATE TYPE "public"."enum_procedures_icon" AS ENUM('pregled', 'kap', 'krema', 'igla', 'kontrola', 'sat', 'mikro', 'rf', 'kolagen', 'brijac', 'laser', 'ekran', 'coil', 'voda', 'vakuum', 'lice', 'usne', 'fokus', 'dlaka', 'odmor', 'sjaj', 'krug', 'telefon');
  ALTER TABLE "procedures" ALTER COLUMN "icon" SET DEFAULT 'pregled'::"public"."enum_procedures_icon";
  ALTER TABLE "procedures" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_procedures_icon" USING "icon"::"public"."enum_procedures_icon";
  ALTER TABLE "_procedures_v_version_facts" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "_procedures_v_version_facts" ALTER COLUMN "icon" SET DEFAULT 'pregled'::text;
  DROP TYPE "public"."enum__procedures_v_version_facts_icon";
  CREATE TYPE "public"."enum__procedures_v_version_facts_icon" AS ENUM('pregled', 'kap', 'krema', 'igla', 'kontrola', 'sat', 'mikro', 'rf', 'kolagen', 'brijac', 'laser', 'ekran', 'coil', 'voda', 'vakuum', 'lice', 'usne', 'fokus', 'dlaka', 'odmor', 'sjaj', 'krug', 'telefon');
  ALTER TABLE "_procedures_v_version_facts" ALTER COLUMN "icon" SET DEFAULT 'pregled'::"public"."enum__procedures_v_version_facts_icon";
  ALTER TABLE "_procedures_v_version_facts" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__procedures_v_version_facts_icon" USING "icon"::"public"."enum__procedures_v_version_facts_icon";
  ALTER TABLE "_procedures_v_version_steps" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "_procedures_v_version_steps" ALTER COLUMN "icon" SET DEFAULT 'pregled'::text;
  DROP TYPE "public"."enum__procedures_v_version_steps_icon";
  CREATE TYPE "public"."enum__procedures_v_version_steps_icon" AS ENUM('pregled', 'kap', 'krema', 'igla', 'kontrola', 'sat', 'mikro', 'rf', 'kolagen', 'brijac', 'laser', 'ekran', 'coil', 'voda', 'vakuum', 'lice', 'usne', 'fokus', 'dlaka', 'odmor', 'sjaj', 'krug', 'telefon');
  ALTER TABLE "_procedures_v_version_steps" ALTER COLUMN "icon" SET DEFAULT 'pregled'::"public"."enum__procedures_v_version_steps_icon";
  ALTER TABLE "_procedures_v_version_steps" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__procedures_v_version_steps_icon" USING "icon"::"public"."enum__procedures_v_version_steps_icon";
  ALTER TABLE "_procedures_v" ALTER COLUMN "version_icon" SET DATA TYPE text;
  ALTER TABLE "_procedures_v" ALTER COLUMN "version_icon" SET DEFAULT 'pregled'::text;
  DROP TYPE "public"."enum__procedures_v_version_icon";
  CREATE TYPE "public"."enum__procedures_v_version_icon" AS ENUM('pregled', 'kap', 'krema', 'igla', 'kontrola', 'sat', 'mikro', 'rf', 'kolagen', 'brijac', 'laser', 'ekran', 'coil', 'voda', 'vakuum', 'lice', 'usne', 'fokus', 'dlaka', 'odmor', 'sjaj', 'krug', 'telefon');
  ALTER TABLE "_procedures_v" ALTER COLUMN "version_icon" SET DEFAULT 'pregled'::"public"."enum__procedures_v_version_icon";
  ALTER TABLE "_procedures_v" ALTER COLUMN "version_icon" SET DATA TYPE "public"."enum__procedures_v_version_icon" USING "version_icon"::"public"."enum__procedures_v_version_icon";
  ALTER TABLE "procedures" DROP COLUMN "kind";
  ALTER TABLE "procedures" DROP COLUMN "emergency";
  ALTER TABLE "_procedures_v" DROP COLUMN "version_kind";
  ALTER TABLE "_procedures_v" DROP COLUMN "version_emergency";
  ALTER TABLE "price_groups" DROP COLUMN "note";
  ALTER TABLE "clinics" DROP COLUMN "surgery";
  DROP TYPE "public"."enum_procedures_kind";
  DROP TYPE "public"."enum__procedures_v_version_kind";
  DROP TYPE "public"."enum_clinics_surgery";`)
}
