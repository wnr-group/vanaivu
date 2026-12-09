// Pictures and fabric write-ups for the pages that await material from the Vanaivu team.
import { FABRICS } from "./fabrics";

// Pictures from the Vanaivu team. Put the file in /public/client and add a line here, for example
//   "fabric-banner": "/client/fabric-banner.jpg",
// Each one replaces the stand-in of the same name.
//
// Picture names:
//   fabric-banner                 Fabric Intelligence banner (wide, about 2400 × 1000)
//   process-1 … process-6         "Six steps" on the home page (upright, about 900 × 1200)
//   fabric-<fabric>               Main picture of a fabric, e.g. fabric-cotton (about 1600 × 1200)
//   fabric-<fabric>-<chapter>     Chapter pictures (about 1600 × 1200), where <chapter> is one of
//                                 roots, material, making, colour, care, detail, forms
const SUPPLIED: Record<string, string> = {};

// STAND-INS, not real photographs: generated brand pictures and rendered fabric textures.
// A name with no picture at all shows a labelled placeholder.
const CHAPTERS = ["roots", "material", "making", "colour", "care", "detail", "forms"];
const STAND_INS: Record<string, string> = {
  "fabric-banner": "/brand/banner-fabric.jpg",
  ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`process-${n}`, `/brand/step-${n}.jpg`])),
  ...Object.fromEntries(FABRICS.flatMap(({ slug }) => [
    [`fabric-${slug}`, `/fabrics/${slug}-1.jpg`],
    ...CHAPTERS.map((chapter, i) => [`fabric-${slug}-${chapter}`, `/fabrics/${slug}-${i + 2}.jpg`]),
  ])),
};

export const PICTURES: Record<string, string> = { ...STAND_INS, ...SUPPLIED };

// Fabrics whose wording in lib/fabrics.ts is shown on the Fabric Intelligence pages. A fabric not listed here
// shows "Content to come" placeholders instead. All fabrics are live now. The wording in lib/fabrics.ts is
// still our own draft (the content document only gives the page structure), so have the Vanaivu team review it.
export const APPROVED_FABRICS: string[] = FABRICS.map((f) => f.slug);
