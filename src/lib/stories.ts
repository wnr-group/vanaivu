// Style Stories: outfits shown on /style-stories, which customers can customise and buy.
// SAMPLE CONTENT: names, descriptions, prices and extra charges are placeholders, and the pictures are
// stock photographs. Replace them with VANAIVU's own made outfits before launch, then run
// `npm run db:stories` so the shop database matches this file.
//
// Shared by server and browser code, so keep it free of database and server imports.
import { FABRICS, getFabric } from "./fabrics";

export const AS_SHOWN = "As shown";
export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Custom"];
export const NECKLINES = [AS_SHOWN, "Round", "V-neck", "Square", "Boat", "Sweetheart", "High neck"];
export const SLEEVES = [AS_SHOWN, "Sleeveless", "Cap", "Short", "Elbow", "Three-quarter", "Full"];
export const LENGTHS = [AS_SHOWN, "Hip", "Knee", "Calf", "Ankle", "Floor"];
export const BODY_TYPES = ["Hourglass", "Pear / Triangle", "Inverted Triangle", "Rectangle", "Apple / Oval"];
export const SKIN_TONES = [
  { name: "Porcelain", hex: "#f6ddd0" }, { name: "Cream", hex: "#ecc9a8" }, { name: "Golden", hex: "#d5a475" },
  { name: "Caramel", hex: "#b57a4e" }, { name: "Bronze", hex: "#8d5634" }, { name: "Rich Brown", hex: "#593421" },
];
export const MEASURES = [["bust", "Bust"], ["waist", "Waist"], ["hip", "Hip"]] as const;
export const MEASURE_RANGE = { min: 50, max: 180 }; // centimetres

export const EMBELLISHMENT_PRICE = 350;
export const CUSTOM_FIT_PRICE = 250;
/** Relative cost of each fabric. Only a dearer fabric than the pictured one adds to the price. */
const FABRIC_COST: Record<string, number> = { cotton: 0, rayon: 0, viscose: 100, crepe: 200, georgette: 300, chiffon: 300, linen: 400, satin: 400, organza: 500 };

export const STORIES = [
  { slug: "muse", name: "Muse", line: "Statement pieces for the days you want to be remembered." },
  { slug: "in-sync", name: "In Sync", line: "Matched sets that arrive already put together." },
  { slug: "flow-state", name: "Flow State", line: "Soft drapes that move when you do." },
  { slug: "twirl-theory", name: "Twirl Theory", line: "Flares and pleats made for spinning." },
  { slug: "the-ease-edit", name: "The Ease Edit", line: "Relaxed shapes for every day." },
];

export type Design = {
  slug: string; story: string; name: string; silhouette: string; image: string; alt: string;
  fabric: string; fabrics: string[]; price: number;
};

const d = (story: string, slug: string, name: string, silhouette: string, photo: string, alt: string, fabrics: string[], price: number): Design =>
  ({ story, slug, name, silhouette, image: `https://images.unsplash.com/photo-${photo}`, alt, fabric: fabrics[0], fabrics, price });

export const DESIGNS: Design[] = [
  d("muse", "wine-bloom", "Wine Bloom", "Maxi", "1568252542512-9fe8fe9c87bb", "A wine tulle gown scattered with flowers", ["organza", "georgette", "chiffon"], 6490),
  d("muse", "moonlit-layers", "Moonlit Layers", "Anarkali · Layered", "1583391733956-3750e0ff4e8b", "A pale embroidered outfit with a long dupatta", ["georgette", "chiffon", "organza"], 5290),
  d("muse", "violet-hour", "Violet Hour", "Maxi", "1551803091-e20673f15770", "A violet lace dress with long sleeves", ["georgette", "crepe", "satin"], 4290),
  d("muse", "ivory-note", "Ivory Note", "Co-ord", "1571513722275-4b41940f54b8", "An ivory tailored jacket with a red flower", ["crepe", "linen", "satin"], 4590),

  d("in-sync", "midnight-wrap-set", "Midnight Wrap Set", "Co-ord · Wrap top and pants", "1562572159-4efc207f5aff", "A navy wrap top with matching trousers", ["crepe", "rayon", "linen"], 3290),
  d("in-sync", "ruby-shimmer-set", "Ruby Shimmer Set", "Co-ord · Top and skirt", "1550614000-4895a10e1bfd", "Wine sequinned tops with layered skirts", ["georgette", "satin", "crepe"], 5890),
  d("in-sync", "marigold-set", "Marigold Set", "Co-ord · Top and pants", "1515886657613-9f3515b0c78f", "A bright yellow cropped top and trousers", ["cotton", "rayon", "viscose"], 2790),
  d("in-sync", "earth-and-sand", "Earth and Sand", "Co-ord · Shirt and pants", "1614251055880-ee96e4803393", "A rust printed shirt with sand trousers", ["linen", "cotton", "rayon"], 3090),

  d("flow-state", "sea-breeze", "Sea Breeze", "Maxi · Wrap", "1539008835657-9e8e9680c956", "A pale blue wrap dress on a beach", ["georgette", "chiffon", "rayon"], 3890),
  d("flow-state", "teal-drift", "Teal Drift", "Maxi · Pleated", "1609357605129-26f69add5d6e", "A flowing teal dress with full sleeves", ["chiffon", "georgette", "crepe"], 3990),
  d("flow-state", "saffron-wrap", "Saffron Wrap", "Maxi · Wrap", "1612722432474-b971cdcea546", "A mustard wrap dress tied at the waist", ["satin", "rayon", "crepe"], 3690),
  d("flow-state", "coral-evening", "Coral Evening", "Maxi · Empire waist", "1596783074918-c84cb06531ca", "A long coral dress with short sleeves", ["rayon", "viscose", "crepe"], 3190),

  d("twirl-theory", "scarlet-spin", "Scarlet Spin", "Maxi · Flared", "1595777457583-95e059d581b8", "A red dress with a wide swirling skirt", ["satin", "georgette", "crepe"], 4490),
  d("twirl-theory", "poppy-flare", "Poppy Flare", "Anarkali · Panelled", "1572804013309-59a88b7e92f1", "A red printed dress with a flared skirt", ["cotton", "rayon", "georgette"], 3390),
  d("twirl-theory", "polka-turn", "Polka Turn", "Skirt & Tops", "1502716119720-b23a93e5fe1b", "A wine polka dot top and skirt", ["rayon", "crepe", "georgette"], 2990),
  d("twirl-theory", "pleat-and-stripe", "Pleat and Stripe", "Skirt & Tops · Box pleated", "1583496661160-fb5886a0aaaa", "A striped shirt with a black pleated skirt", ["cotton", "crepe", "linen"], 2890),

  d("the-ease-edit", "plum-day-dress", "Plum Day Dress", "Kurta · A-line", "1585487000160-6ebcfceb0d03", "A plum buttoned dress with a gathered skirt", ["cotton", "linen", "viscose"], 2390),
  d("the-ease-edit", "sunlit-tunic", "Sunlit Tunic", "Kurti · Tunic", "1617019114583-affb34d1b3cd", "An ivory belted shirt tunic", ["linen", "cotton", "rayon"], 2190),
  d("the-ease-edit", "blush-utility-pants", "Blush Utility Pants", "Pants", "1594633312681-425c7b97ccd1", "Blush trousers with pockets and gathered ankles", ["rayon", "cotton", "viscose"], 1690),
  d("the-ease-edit", "white-weekend", "White Weekend", "Skirt & Tops · Tiered", "1515372039744-b8f02a3ae446", "A white off-shoulder top with a tiered skirt", ["cotton", "linen", "rayon"], 2690),
];

export const productSlug = (design: Design) => `ss-${design.slug}`;
export const getDesign = (slug: string) => DESIGNS.find((x) => x.slug === slug);
export const designForProduct = (slug: string) => DESIGNS.find((x) => productSlug(x) === slug);
export const getStory = (slug: string) => STORIES.find((x) => x.slug === slug)!;

export const fabricExtra = (design: Design, fabric: string) => Math.max(0, (FABRIC_COST[fabric] ?? 0) - (FABRIC_COST[design.fabric] ?? 0));
export const embellishmentsFor = (fabric: string) => getFabric(fabric)?.detail.points ?? [];

export type Selection = {
  fabric: string; neckline: string; sleeve: string; length: string; embellishments: string[];
  skinTone?: string; bodyType?: string; measurements?: { bust: number; waist: number; hip: number };
};

/** Extra charges on top of the design's price. Always worked out on the server for the bag and orders. */
export const extrasFor = (design: Design, s: Selection) =>
  fabricExtra(design, s.fabric) + s.embellishments.length * EMBELLISHMENT_PRICE + (s.measurements ? CUSTOM_FIT_PRICE : 0);

/**
 * Checks what the browser sent against the design's own options.
 * Returns a clean copy (fixed key order, so equal choices give equal JSON) or an error message.
 */
export function checkSelection(design: Design, size: string, s: Selection): { ok: true; selection: Selection } | { ok: false; error: string } {
  const bad = { ok: false as const, error: "Please check your choices and try again." };
  if (!s || !design.fabrics.includes(s.fabric) || !FABRICS.some((f) => f.slug === s.fabric)) return bad;
  if (!NECKLINES.includes(s.neckline) || !SLEEVES.includes(s.sleeve) || !LENGTHS.includes(s.length)) return bad;
  if (!Array.isArray(s.embellishments)) return bad;
  const allowed = embellishmentsFor(s.fabric);
  if (s.embellishments.some((e) => !allowed.includes(e))) return bad;
  if (s.skinTone && !SKIN_TONES.some((t) => t.name === s.skinTone)) return bad;
  if (s.bodyType && !BODY_TYPES.includes(s.bodyType)) return bad;
  const selection: Selection = {
    fabric: s.fabric, neckline: s.neckline, sleeve: s.sleeve, length: s.length,
    embellishments: allowed.filter((e) => s.embellishments.includes(e)),
  };
  if (s.skinTone) selection.skinTone = s.skinTone;
  if (s.bodyType) selection.bodyType = s.bodyType;
  if (size === "Custom") {
    const m = s.measurements;
    const fine = (n: unknown) => typeof n === "number" && n >= MEASURE_RANGE.min && n <= MEASURE_RANGE.max;
    if (!m || !fine(m.bust) || !fine(m.waist) || !fine(m.hip))
      return { ok: false, error: `Enter bust, waist and hip between ${MEASURE_RANGE.min} and ${MEASURE_RANGE.max} cm.` };
    selection.measurements = { bust: m.bust, waist: m.waist, hip: m.hip };
  }
  return { ok: true, selection };
}

/** Readable summary of the choices, for the bag, the order and the tailor. */
export function describeSelection(s: Selection): string {
  return [
    `Fabric: ${getFabric(s.fabric)?.name ?? s.fabric}`,
    `Neckline: ${s.neckline}`,
    `Sleeves: ${s.sleeve}`,
    `Length: ${s.length}`,
    s.embellishments.length ? `Embellishments: ${s.embellishments.join(", ")}` : null,
    s.measurements ? `Measurements (cm): bust ${s.measurements.bust}, waist ${s.measurements.waist}, hip ${s.measurements.hip}` : null,
    s.skinTone ? `Skin tone: ${s.skinTone}` : null,
    s.bodyType ? `Body type: ${s.bodyType}` : null,
  ].filter(Boolean).join(" · ");
}
