export type Clinic = {
  /** Kako se ordinacija zove na sajtu: „Beograd, TC Galerija“. */
  name: string;
  city: string;
  /** Oznaka države za Google: RS, ME. */
  country: string;
  address: string;
  hours: string;
  phone: string;
};
