export type DrawingProps = {
  /** Redni broj izabrane opcije (regija, količina, protokol). */
  option: number;
  /** Izbor klikom na crtež; imaju ga samo crteži sa tačkama. */
  onSelect?: (option: number) => void;
};
