import { ArticlesHome } from "@/src/3-widgets/articles";
import { Clinics } from "@/src/3-widgets/clinics";
import { DoctorsHome } from "@/src/3-widgets/doctors/home";
import { Faq } from "@/src/3-widgets/faq";
import { Hero } from "@/src/3-widgets/hero";
import { MessageForm } from "@/src/3-widgets/message-form";
import { ProcedureExplorer } from "@/src/3-widgets/procedure-explorer";
import { Reassurance } from "@/src/3-widgets/reassurance";
import { ServicesHome } from "@/src/3-widgets/services/home";
import { TestimonialsHome } from "@/src/3-widgets/testimonials/home";
import { Ticker } from "@/src/3-widgets/ticker";
import { getClinics } from "@/src/5-entities/clinic/api/clinics";
import { getDoctors } from "@/src/5-entities/doctor/api/doctors";
import { FAQ_GROUPS } from "@/src/5-entities/faq";
import { getPriceGroups } from "@/src/5-entities/price/api/prices";
import { isSurgery } from "@/src/5-entities/procedure";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";
import { faqJsonLd } from "@/src/6-shared/lib/seo";
import { JsonLd } from "@/src/6-shared/ui/json-ld";

export async function HomePage() {
  const [procedures, doctors, clinics, prices] = await Promise.all([getProcedures(), getDoctors(), getClinics(), getPriceGroups()]);

  return (
    <>
      <JsonLd data={faqJsonLd(FAQ_GROUPS.flatMap((group) => group.items))} />
      <Hero />
      <Ticker />
      <ProcedureExplorer procedures={procedures.filter((procedure) => !isSurgery(procedure))} />
      <DoctorsHome doctors={doctors} />
      <TestimonialsHome />
      <Reassurance prices={prices} />
      <ServicesHome />
      <Faq />
      <ArticlesHome />
      <MessageForm kind="question" />
      <Clinics clinics={clinics} />
    </>
  );
}
