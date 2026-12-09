"use client";
import { AssetImage } from "@/components/brand/AssetImage";
import { useState, type ReactNode } from "react";
import { ArrowRight, Check, PencilLine } from "lucide-react";
import { APPROVED_FABRICS } from "@/lib/assets";
import type { Fabric } from "@/lib/fabrics";

const chips = (items: string[]) => (
  <ul className="mt-6 flex flex-wrap gap-3">
    {items.map((item) => <li key={item} className="rounded-full bg-mist px-4 py-2 text-[14px]">{item}</li>)}
  </ul>
);

const text = (value: string) => <p className="font-logo text-[23px] leading-relaxed">{value}</p>;

type Chapter = { key: string; title: string; subtitle: string; photo: string; needs: string; content: ReactNode };

/** Stands in for wording the Vanaivu team has still to supply. */
const toCome = (needs: string) => (
  <div className="rounded-[24px] border border-dashed border-lavender/40 bg-white/60 p-6">
    <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-lavender"><PencilLine size={15} strokeWidth={1.6} /> Content to come</p>
    <p className="mt-3 font-logo text-[22px] leading-snug text-stone">{needs}</p>
    <span aria-hidden className="mt-5 block space-y-2.5">
      {["w-full", "w-11/12", "w-4/5"].map((w) => <span key={w} className={`block h-2.5 rounded-full bg-mist ${w}`} />)}
    </span>
  </div>
);

/** The seven chapters of a fabric's story, shown one at a time to keep the page short. */
export function FabricChapters({ fabric }: { fabric: Fabric }) {
  const [active, setActive] = useState(0);
  const [table, setTable] = useState(false);
  const approved = APPROVED_FABRICS.includes(fabric.slug);

  const chapters: Chapter[] = [
    { key: "roots", needs: "Where this fabric comes from, and a little of its history.", title: "Its Roots", subtitle: "Place of origin", photo: "the place of origin", content: text(fabric.roots) },
    { key: "material", needs: "The fibre or yarn it is made from.", title: "Nature's Gift", subtitle: "Raw material", photo: "the raw material", content: <>{text(fabric.gift.text)}{chips(fabric.gift.points)}</> },
    {
      key: "making", needs: "The manufacturing process, step by step.", title: "From Fibre to Fabric", subtitle: "Process of making", photo: "the making process",
      content: (
        <>
          {text(fabric.making.text)}
          <ol className="mt-5 space-y-3">
            {fabric.making.points.map((step, i) => (
              <li key={step} className="flex items-center gap-4 text-[15px]">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lavender text-[13px] font-bold text-paper">{i + 1}</span>{step}
              </li>
            ))}
          </ol>
        </>
      ),
    },
    { key: "colour", needs: "How it is dyed and printed.", title: "A Palette of Possibilities", subtitle: "Colouring methods", photo: "the dyeing process", content: <>{text(fabric.colour.text)}{chips(fabric.colour.points)}</> },
    {
      key: "care", needs: "How to wash, dry, iron and store it.", title: "Care That Lasts", subtitle: "Fabric maintenance", photo: "fabric care",
      content: (
        <ul className="space-y-4">
          {fabric.care.map((tip) => (
            <li key={tip} className="flex items-start gap-4 font-logo text-[22px] leading-snug">
              <Check size={20} strokeWidth={1.6} className="mt-1 shrink-0 text-gold" />{tip}
            </li>
          ))}
        </ul>
      ),
    },
    { key: "detail", needs: "Which embellishments suit it.", title: "The Art of Detailing", subtitle: "Embellishment suitability", photo: "embellishment on this fabric", content: <>{text(fabric.detail.text)}{chips(fabric.detail.points)}</> },
    {
      key: "forms", needs: "Its properties and the outfits it suits best.", title: "Its Forms", subtitle: "Properties and best outfit pairings", photo: "outfits in this fabric",
      content: (
        <>
          {text(fabric.forms.text)}
          <h3 className="eyebrow mt-7 text-gold">Properties</h3>
          {chips(fabric.forms.properties)}
          <h3 className="eyebrow mt-7 text-gold">Best outfit pairings</h3>
          {chips(fabric.forms.outfits)}
        </>
      ),
    },
  ];

  const rows: [string, string][] = [
    ["Origin", fabric.roots],
    ["Raw materials", fabric.gift.points.join(", ")],
    ["Manufacturing process", fabric.making.points.join(" → ")],
    ["Colouring methods", fabric.colour.points.join(", ")],
    ["Maintenance", fabric.care.join(". ")],
    ["Embellishment suitability", fabric.detail.points.join(", ")],
    ["Properties", fabric.forms.properties.join(", ")],
    ["Outfit pairings", fabric.forms.outfits.join(", ")],
  ];
  const view = "rounded-full px-5 py-2 text-[13px] transition-colors aria-pressed:bg-ink aria-pressed:text-paper";

  return (
    <section className="container-x py-16 lg:py-20" aria-label={`The story of ${fabric.name}`}>
      <div className="mb-8 flex justify-center">
        <div role="group" aria-label="How to read this" className="inline-flex gap-1 rounded-full border border-line bg-white p-1">
          <button type="button" onClick={() => setTable(false)} aria-pressed={!table} className={view}>Story view</button>
          <button type="button" onClick={() => setTable(true)} aria-pressed={table} className={view}>Table view</button>
        </div>
      </div>

      {table && (
        <table className="mx-auto w-full max-w-4xl animate-fade overflow-hidden rounded-[24px] bg-white text-left">
          <caption className="sr-only">{fabric.name} at a glance</caption>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="w-2/5 bg-mist/60 px-5 py-4 align-top font-serif text-lg font-normal sm:w-1/3">{label}</th>
                <td className="px-5 py-4 text-[14px] leading-relaxed">{approved ? value : <span className="inline-block rounded-lg border border-dashed border-lavender/40 px-3 py-1 text-[13px] text-stone">Content to come</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div hidden={table}>
      <div className="flex gap-2 overflow-x-auto border-b border-line pb-3 xl:justify-center">
        {chapters.map((chapter, i) => (
          <button key={chapter.title} type="button" onClick={() => setActive(i)} aria-pressed={i === active}
            className="shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-logo text-[19px] font-semibold transition-colors hover:bg-mist aria-pressed:bg-lavender aria-pressed:text-paper">
            {chapter.title}
          </button>
        ))}
      </div>

      {chapters.map((chapter, i) => (
        <div key={chapter.title} hidden={i !== active} className="mt-10 animate-fade">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            <figure className="relative min-h-[320px] overflow-hidden rounded-[32px] lg:min-h-[460px]">
              <AssetImage name={`fabric-${fabric.slug}-${chapter.key}`} label={`${fabric.name}: ${chapter.photo}`} sizes="(min-width:1024px) 50vw, 100vw" />
            </figure>
            <div className="flex flex-col justify-center">
              <p className="eyebrow text-gold">{chapter.subtitle}</p>
              <h2 className="mb-6 mt-3 font-serif text-4xl lg:text-5xl">{chapter.title}</h2>
              {approved ? chapter.content : toCome(chapter.needs)}
              {i < chapters.length - 1 && (
                <button type="button" onClick={() => setActive(i + 1)} className="mt-9 inline-flex items-center gap-2 self-start text-[14px] text-lavender hover:text-ink">
                  Next: {chapters[i + 1].title} <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
      </div>
    </section>
  );
}
