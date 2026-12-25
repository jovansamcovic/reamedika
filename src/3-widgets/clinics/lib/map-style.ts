import type { LayerSpecification, StyleSpecification } from "maplibre-gl";

/** OpenStreetMap podaci preko OpenFreeMap: bez ključa, bez registracije, bez kolačića. */
export const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

/** Boje mape prate krem boju sajta (tema u globals.css). */
const COLORS = {
  ground: "#fcf1d6",
  building: "#f1dfb4",
  road: "#ffffff",
  water: "#d3e0e3",
  green: "#e3e6c2",
  text: "#5a4e33",
};

/** Slojevi koji samo prave gužvu na maloj mapi. */
const HIDDEN = ["poi", "housenumber", "boundary", "aeroway", "aerodrome_label"];
/** Oznake puteva (E-75), pruge i staze; prepoznaju se po imenu sloja. */
const HIDDEN_IDS = /shield|railway|path/;

const LATIN = ["coalesce", ["get", "name:sr-Latn"], ["get", "name:latin"], ["get", "name"]];

function recolor(layer: LayerSpecification): LayerSpecification | null {
  if (layer.type === "background") return { ...layer, paint: { "background-color": COLORS.ground } };
  // Reljef u pozadini vidi se samo na malom uvećanju.
  if (layer.type === "raster") return null;

  const source = "source-layer" in layer ? (layer["source-layer"] ?? "") : "";
  if (HIDDEN.includes(source) || HIDDEN_IDS.test(layer.id)) return null;

  if (layer.type === "fill") {
    if (source === "building") return { ...layer, paint: { "fill-color": COLORS.building } };
    if (source === "water") return { ...layer, paint: { "fill-color": COLORS.water } };
    if (source === "park" || source === "landcover") return { ...layer, paint: { "fill-color": COLORS.green } };
    if (source === "transportation") return { ...layer, paint: { "fill-color": COLORS.road } };
    return null;
  }
  if (layer.type === "line") {
    if (source === "transportation") return { ...layer, paint: { ...layer.paint, "line-color": COLORS.road } };
    if (source === "waterway") return { ...layer, paint: { ...layer.paint, "line-color": COLORS.water } };
    return null;
  }
  if (layer.type === "symbol" && layer.layout && "text-field" in layer.layout) {
    return {
      ...layer,
      layout: { ...layer.layout, "text-field": LATIN },
      paint: { "text-color": COLORS.text, "text-halo-color": COLORS.road, "text-halo-width": 1.2 },
    } as LayerSpecification;
  }
  return null;
}

/** Stil „positron“ u bojama sajta i sa nazivima ulica latinicom. */
export function brandStyle(style: StyleSpecification): StyleSpecification {
  return { ...style, layers: style.layers.map(recolor).filter((layer) => layer !== null) };
}
