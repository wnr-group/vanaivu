// DRAFT fabric content. The wording has not been checked by the client, so the Fabric Intelligence pages show
// placeholders until a fabric is listed in APPROVED_FABRICS (lib/assets.ts). The shop still uses the names,
// fabric list and embellishment options from here.
// Pictures in /public/fabrics are rendered textures, standing in until real photographs arrive (lib/assets.ts).

export type Fabric = {
  slug: string;
  name: string;
  line: string;
  tags: string[];
  roots: string;
  gift: { text: string; points: string[] };
  making: { text: string; points: string[] };
  colour: { text: string; points: string[] };
  care: string[];
  detail: { text: string; points: string[] };
  forms: { text: string; properties: string[]; outfits: string[] };
};

export const FABRICS: Fabric[] = [
  {
    slug: "cotton", name: "Cotton", line: "Soft, breathable and easy to live in.",
    tags: ["Breathable", "Soft", "Absorbent", "Easy care"],
    roots: "Cotton has been grown, spun and woven on the Indian subcontinent for thousands of years, and Indian cottons were traded across the world long before machine looms.",
    gift: { text: "Cotton is a natural fibre that grows around the seeds of the cotton plant, inside a pod called the boll.", points: ["Plant fibre", "Almost pure cellulose", "Biodegradable"] },
    making: { text: "The fluffy bolls are turned into yarn and then into cloth.", points: ["Picking the bolls", "Ginning to remove seeds", "Carding and spinning", "Weaving or knitting", "Washing and finishing"] },
    colour: { text: "Cotton takes colour well and suits both traditional and modern methods.", points: ["Reactive dyeing", "Hand block printing", "Tie and dye", "Natural indigo"] },
    care: ["Wash in cool or lukewarm water", "Wash dark colours separately", "Dry in shade to protect colour", "Iron while slightly damp", "Expect slight shrinkage on first wash"],
    detail: { text: "A stable weave that holds stitches neatly, so it welcomes handwork.", points: ["Chikankari", "Thread embroidery", "Mirror work", "Lace trims"] },
    forms: { text: "From airy voile and cambric to sturdier poplin and khadi.", properties: ["Comfortable in heat", "Holds its shape", "Creases easily"], outfits: ["Kurta", "Co-ord", "Pants", "Maxi"] },
  },
  {
    slug: "rayon", name: "Rayon", line: "Fluid and smooth, with a graceful fall.",
    tags: ["Fluid drape", "Smooth", "Breathable", "Rich colour"],
    roots: "Rayon was developed in Europe in the late 19th century as an affordable alternative to silk, and was first sold as artificial silk.",
    gift: { text: "Rayon begins with cellulose, usually from wood pulp, which is processed into a new fibre.", points: ["Wood pulp cellulose", "Regenerated fibre", "Neither fully natural nor synthetic"] },
    making: { text: "The cellulose is dissolved and formed again as fine filaments.", points: ["Pulping the wood", "Dissolving into a thick solution", "Pushing through fine nozzles", "Spinning into yarn", "Weaving and finishing"] },
    colour: { text: "Its smooth, absorbent fibre gives bright, even colour.", points: ["Reactive dyeing", "Screen printing", "Digital printing"] },
    care: ["Hand wash gently in cold water", "Do not wring, it is weaker when wet", "Dry flat or on a line in shade", "Iron inside out on low to medium", "Check the label for dry clean only"],
    detail: { text: "Best with light work that lets the fabric keep moving.", points: ["Prints", "Light thread embroidery", "Lace trims", "Tassels"] },
    forms: { text: "Available as plain, slub and twill weaves.", properties: ["Drapes softly", "Feels cool", "May shrink if washed warm"], outfits: ["Kurta", "Anarkali", "Kaftan", "Maxi"] },
  },
  {
    slug: "crepe", name: "Crepe", line: "A crinkled texture that moves beautifully.",
    tags: ["Textured", "Graceful drape", "Resists creases"],
    roots: "The name comes from the French crêpe, from the Latin word for curled. Crepes were long woven in silk, with crepe de Chine among the best known.",
    gift: { text: "Crepe describes the texture rather than one fibre. It can be made from several.", points: ["Silk", "Viscose", "Polyester and blends"] },
    making: { text: "Tightly twisted yarns give crepe its pebbled surface.", points: ["Spinning the yarn with a high twist", "Weaving the cloth", "Wetting so the yarns pull and crinkle", "Drying and finishing"] },
    colour: { text: "Colour looks deep and soft on the textured surface.", points: ["Piece dyeing", "Digital printing", "Screen printing"] },
    care: ["Follow the label, silk crepe is often dry clean", "Wash gently in cold water if washable", "Do not wring or twist", "Dry in shade", "Iron on low with a pressing cloth"],
    detail: { text: "Takes light to medium embellishment while keeping its fall.", points: ["Sequins", "Thread embroidery", "Piping", "Pin tucks"] },
    forms: { text: "Ranges from light crepe de Chine to heavier moss crepe.", properties: ["Elegant fall", "Slight natural give", "Hides creases"], outfits: ["Kurti", "Co-ord", "Pants", "Skirt & Tops"] },
  },
  {
    slug: "chiffon", name: "Chiffon", line: "Sheer, light and made to float.",
    tags: ["Sheer", "Featherlight", "Flowing"],
    roots: "Chiffon takes its name from a French word for cloth. It was first a silk luxury, and later became widely made in synthetic fibres.",
    gift: { text: "Chiffon is a fine, open plain weave that can be made from different yarns.", points: ["Silk", "Polyester", "Nylon"] },
    making: { text: "Fine twisted yarns are woven loosely and evenly.", points: ["Twisting fine yarns in two directions", "Alternating them on the loom", "Plain weaving with open spaces", "Gentle finishing"] },
    colour: { text: "Its sheerness makes colour look soft and layered.", points: ["Solid dyeing", "Ombré shading", "Digital printing", "Tie and dye"] },
    care: ["Hand wash very gently or dry clean", "Use a mild detergent", "Do not wring", "Dry flat in shade", "Iron on low with a cloth between"],
    detail: { text: "Delicate, so keep embellishment light and usually line it.", points: ["Fine sequins", "Delicate borders", "Ruffles", "Lace edging"] },
    forms: { text: "Plain, printed or with woven dots and stripes.", properties: ["Very light", "Needs a lining", "Can snag"], outfits: ["Anarkali", "Kaftan", "Maxi", "Skirt & Tops"] },
  },
  {
    slug: "georgette", name: "Georgette", line: "Chiffon's sturdier, springier cousin.",
    tags: ["Flowing", "Textured", "Durable for its weight"],
    roots: "Georgette is named after Georgette de la Plante, a French dressmaker of the early 20th century.",
    gift: { text: "A sheer crepe fabric, woven from a range of fibres.", points: ["Silk", "Polyester", "Viscose blends"] },
    making: { text: "Highly twisted yarns create a fine grainy surface.", points: ["High-twist yarn spinning", "Alternating twist directions", "Open plain weaving", "Finishing to bring up the texture"] },
    colour: { text: "Holds prints and solid shades with a soft, matte look.", points: ["Solid dyeing", "Bandhani", "Digital printing"] },
    care: ["Dry clean silk georgette", "Hand wash synthetics in cold water", "Do not wring", "Dry in shade", "Iron on low"],
    detail: { text: "Carries embroidery better than chiffon, with a lining beneath.", points: ["Sequins", "Zari", "Chikankari", "Gota work"] },
    forms: { text: "Pure silk, faux and stretch georgette.", properties: ["Lively drape", "Slightly sheer", "Resists creases"], outfits: ["Anarkali", "Kurta", "Maxi", "Skirt & Tops"] },
  },
  {
    slug: "organza", name: "Organza", line: "Crisp, sheer and quietly dramatic.",
    tags: ["Crisp", "Sheer", "Holds volume", "Sheen"],
    roots: "Organza was traditionally woven from silk. Its name is often linked to Urgench, an old trading town in Central Asia.",
    gift: { text: "A thin, stiff plain weave from fine continuous filaments.", points: ["Silk", "Polyester", "Nylon"] },
    making: { text: "Fine yarns are woven openly and kept crisp.", points: ["Preparing fine filament yarns", "Keeping silk's natural gum for stiffness", "Open plain weaving", "Crisp finishing"] },
    colour: { text: "Light passes through, giving colour a luminous quality.", points: ["Solid dyeing", "Hand painting", "Digital printing"] },
    care: ["Dry clean is safest", "Store hanging or loosely rolled", "Avoid water spots on silk", "Iron on low with a cloth between", "Keep away from sharp jewellery"],
    detail: { text: "Its firm surface shows off raised and decorative work.", points: ["Embroidery", "Appliqué", "Hand painting", "Zari borders"] },
    forms: { text: "Silk, tissue and embroidered organza.", properties: ["Holds structure", "See-through", "Creases can set"], outfits: ["Skirt & Tops", "Anarkali", "Kurti", "Maxi"] },
  },
  {
    slug: "linen", name: "Linen", line: "Cool, textured and better with every wash.",
    tags: ["Very breathable", "Strong", "Natural texture"],
    roots: "Linen is among the oldest known textiles. It was prized in ancient Egypt for its coolness and purity.",
    gift: { text: "Linen comes from the fibres inside the stem of the flax plant.", points: ["Flax plant fibre", "Naturally strong", "Biodegradable"] },
    making: { text: "Drawing fibre from the stem takes patience.", points: ["Harvesting flax", "Retting to loosen the fibres", "Scutching and combing", "Spinning into yarn", "Weaving and softening"] },
    colour: { text: "Its natural weave gives colour a gentle, earthy depth.", points: ["Natural undyed shades", "Reactive dyeing", "Yarn dyeing", "Block printing"] },
    care: ["Wash gently in cool or warm water", "Use a mild detergent", "Dry in shade", "Iron while damp", "Embrace a few soft creases"],
    detail: { text: "Suits understated work that complements its texture.", points: ["Thread embroidery", "Cutwork", "Contrast stitching", "Wooden buttons"] },
    forms: { text: "Pure linen, linen-cotton and linen-silk blends.", properties: ["Stays cool", "Hard wearing", "Creases readily"], outfits: ["Kurta", "Co-ord", "Pants", "Kurti"] },
  },
  {
    slug: "satin", name: "Satin", line: "A glossy face with a liquid drape.",
    tags: ["Lustrous", "Smooth", "Fluid drape"],
    roots: "Satin weaving developed in China. The name is thought to come from Zaitun, the Arabic name for the port of Quanzhou, where traders bought it.",
    gift: { text: "Satin is a weave, not a fibre. The yarn used decides its feel.", points: ["Silk", "Polyester", "Rayon"] },
    making: { text: "Long floating threads on the surface create the shine.", points: ["Preparing smooth filament yarns", "Satin weaving with long floats", "Pressing between rollers", "Finishing for lustre"] },
    colour: { text: "The sheen makes shades look rich and change with the light.", points: ["Solid dyeing", "Digital printing", "Ombré shading"] },
    care: ["Follow the label for your fibre", "Hand wash cold or dry clean", "Do not wring or rub", "Dry flat in shade", "Iron on the reverse on low"],
    detail: { text: "Looks best with refined details, as needles can leave marks.", points: ["Beadwork at edges", "Piping", "Draping and pleats", "Pearl buttons"] },
    forms: { text: "Silk satin, crepe-back satin and duchess satin.", properties: ["Glossy surface", "Can snag", "Shows water marks"], outfits: ["Maxi", "Co-ord", "Skirt & Tops", "Kurti"] },
  },
  {
    slug: "viscose", name: "Viscose", line: "Silky, soft and cool against the skin.",
    tags: ["Silky", "Absorbent", "Soft drape"],
    roots: "The viscose process was patented in Britain in 1892. Today viscose is the most widely made type of rayon.",
    gift: { text: "Made from plant cellulose, commonly from wood or bamboo pulp.", points: ["Plant cellulose", "Regenerated fibre", "A type of rayon"] },
    making: { text: "Pulp becomes a thick liquid, which is then spun into fibre.", points: ["Treating the pulp with alkali", "Forming the viscose solution", "Spinning through fine nozzles", "Washing and drying the fibre", "Weaving or knitting"] },
    colour: { text: "Absorbs dye readily, so colours come out vivid.", points: ["Reactive dyeing", "Direct dyeing", "Screen and digital printing"] },
    care: ["Wash gently in cold water", "Do not wring", "Dry in shade, away from direct heat", "Iron inside out on low to medium", "Store clean and dry"],
    detail: { text: "Pairs well with light, flexible embellishment.", points: ["Prints", "Light embroidery", "Gathers", "Lace trims"] },
    forms: { text: "Plain, twill and knitted viscose, often blended.", properties: ["Smooth handle", "Falls close to the body", "Weaker when wet"], outfits: ["Kurti", "Kaftan", "Anarkali", "Pants"] },
  },
];

export const getFabric = (slug: string) => FABRICS.find((f) => f.slug === slug);
