export type Doctor = {
  name: string;
  specialty: string;
  /** Adresa biografije; bez nje se link ne prikazuje. */
  profileUrl: string;
  /** Portret; bez njega se ne prikazuje slika. */
  photo?: string;
};
