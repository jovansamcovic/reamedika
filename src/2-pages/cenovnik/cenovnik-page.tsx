import { PriceList } from "@/src/3-widgets/price-list";
import { getPriceGroups } from "@/src/5-entities/price/api/prices";

export async function CenovnikPage() {
  return <PriceList groups={await getPriceGroups()} />;
}
