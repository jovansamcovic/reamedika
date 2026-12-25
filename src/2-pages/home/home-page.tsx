import { Clinics } from "@/src/3-widgets/clinics";
import { Doctors } from "@/src/3-widgets/doctors";
import { Hero } from "@/src/3-widgets/hero";
import { ProcedureExplorer } from "@/src/3-widgets/procedure-explorer";
import { Reassurance } from "@/src/3-widgets/reassurance";
import { Services } from "@/src/3-widgets/services";
import { getClinics } from "@/src/5-entities/clinic/api/clinics";
import { getDoctors } from "@/src/5-entities/doctor/api/doctors";
import { getPriceGroups } from "@/src/5-entities/price/api/prices";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";

export async function HomePage() {
  const [procedures, doctors, clinics, prices] = await Promise.all([getProcedures(), getDoctors(), getClinics(), getPriceGroups()]);

  return (
    <>
      <Hero />
      <ProcedureExplorer procedures={procedures} />
      <Doctors doctors={doctors} />
      <Reassurance />
      <Clinics clinics={clinics} />
      <Services prices={prices} clinics={clinics} />
    </>
  );
}
