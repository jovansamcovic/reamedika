import { Suspense } from "react";

import { Booking, BookingFromUrl } from "@/src/3-widgets/booking";
import { getClinics } from "@/src/5-entities/clinic/api/clinics";
import { EXAM, findPrice, PREOPERATIVE_EXAM, SPECIALIST_EXAM } from "@/src/5-entities/price";
import { getPriceGroups } from "@/src/5-entities/price/api/prices";

export async function ZakazivanjePage() {
  const [clinics, groups] = await Promise.all([getClinics(), getPriceGroups()]);
  if (clinics.length === 0) return null;

  const props = {
    clinics,
    prices: {
      exam: findPrice(groups, EXAM),
      specialist: findPrice(groups, SPECIALIST_EXAM),
      preoperative: findPrice(groups, PREOPERATIVE_EXAM),
    },
  };
  return (
    <Suspense fallback={<Booking {...props} />}>
      <BookingFromUrl {...props} />
    </Suspense>
  );
}
