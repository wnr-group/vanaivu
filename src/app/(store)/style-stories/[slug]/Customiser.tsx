"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { addDesignToBagAction } from "@/app/actions/cart";
import { getFabric } from "@/lib/fabrics";
import { formatINR, imgUrl } from "@/lib/format";
import {
  BODY_TYPES, CUSTOM_FIT_PRICE, EMBELLISHMENT_PRICE, LENGTHS, MEASURES, MEASURE_RANGE, NECKLINES, SKIN_TONES, SLEEVES,
  checkSelection, embellishmentsFor, extrasFor, fabricExtra, type Design, type Selection,
} from "@/lib/stories";
import { useUI } from "@/lib/ui-store";

const chip = (on: boolean) => `rounded-full border px-4 py-2 text-[13px] transition-colors ${on ? "border-lavender bg-lavender text-paper" : "border-ink/20 hover:border-ink"}`;

export function Customiser({ design, storyName, price, variants }: {
  design: Design; storyName: string; price: number; variants: { id: string; size: string }[];
}) {
  const [choice, setChoice] = useState({ fabric: design.fabric, neckline: NECKLINES[0], sleeve: SLEEVES[0], length: LENGTHS[0] });
  const [embellishments, setEmbellishments] = useState<string[]>([]);
  const [size, setSize] = useState<string | null>(null);
  const [measures, setMeasures] = useState({ bust: "", waist: "", hip: "" });
  const [skinTone, setSkinTone] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const { openBag, toast } = useUI();
  const router = useRouter();

  const selection: Selection = {
    ...choice, embellishments,
    skinTone: skinTone || undefined, bodyType: bodyType || undefined,
    measurements: size === "Custom" ? { bust: Number(measures.bust), waist: Number(measures.waist), hip: Number(measures.hip) } : undefined,
  };
  const total = price + extrasFor(design, selection);
  const pick = (patch: Partial<typeof choice>) => { setChoice((c) => ({ ...c, ...patch })); setErr(null); };

  const add = (buyNow: boolean) => {
    setErr(null);
    const variant = variants.find((v) => v.size === size);
    if (!variant) { setErr("Please choose a size."); return; }
    const checked = checkSelection(design, variant.size, selection);
    if (!checked.ok) { setErr(checked.error); return; }
    start(async () => {
      const r = await addDesignToBagAction(variant.id, checked.selection);
      if (!r.ok) { setErr(r.error); return; }
      if (buyNow) router.push("/checkout");
      else { openBag(); toast(`${design.name} added to your bag`); }
    });
  };

  return (
    <div className="container-x mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-[640px] overflow-hidden rounded-[32px] bg-mist lg:sticky lg:top-28">
        <Image src={imgUrl(design.image, 1100)} alt={design.alt} fill sizes="(min-width:1024px) 50vw, 100vw" loading="eager" fetchPriority="high" className="object-cover" />
      </div>

      <div>
        <p className="eyebrow text-gold">{storyName}</p>
        <h1 className="mt-3 font-serif text-4xl lg:text-5xl">{design.name}</h1>
        <p className="mt-2 text-[14px] text-stone">{design.silhouette}</p>
        <p className="mt-4 text-2xl" aria-live="polite">{formatINR(total)}</p>
        <p className="text-[12px] text-stone">Inclusive of all taxes. The picture shows the original outfit, not your changes.</p>

        <Group title="Fabric" value={getFabric(choice.fabric)?.name}>
          <div className="flex flex-wrap gap-4">
            {design.fabrics.map((slug) => {
              const extra = fabricExtra(design, slug);
              return (
                <button key={slug} type="button" aria-pressed={choice.fabric === slug} className="w-20 text-center"
                  onClick={() => { pick({ fabric: slug }); setEmbellishments((list) => list.filter((e) => embellishmentsFor(slug).includes(e))); }}>
                  <span className={`relative mx-auto block size-16 overflow-hidden rounded-full ring-offset-2 ring-offset-paper ${choice.fabric === slug ? "ring-2 ring-lavender" : "ring-1 ring-ink/15"}`}>
                    <Image src={`/fabrics/${slug}-1.jpg`} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="mt-2 block text-[13px]">{getFabric(slug)?.name}</span>
                  <span className="block text-[11px] text-stone">{extra ? `+${formatINR(extra)}` : "Included"}</span>
                </button>
              );
            })}
          </div>
          <Link href={`/fabric-intelligence/${choice.fabric}`} className="link-u mt-3 inline-block text-[12px]">About this fabric</Link>
        </Group>

        <Chips title="Neckline" options={NECKLINES} value={choice.neckline} onPick={(neckline) => pick({ neckline })} />
        <Chips title="Sleeves" options={SLEEVES} value={choice.sleeve} onPick={(sleeve) => pick({ sleeve })} />
        <Chips title="Length" options={LENGTHS} value={choice.length} onPick={(length) => pick({ length })} />

        <Group title="Embellishments" value={`+${formatINR(EMBELLISHMENT_PRICE)} each, optional`}>
          <div className="flex flex-wrap gap-2">
            {embellishmentsFor(choice.fabric).map((e) => {
              const on = embellishments.includes(e);
              return <button key={e} type="button" aria-pressed={on} className={chip(on)} onClick={() => setEmbellishments((list) => (on ? list.filter((x) => x !== e) : [...list, e]))}>{e}</button>;
            })}
          </div>
        </Group>

        <Group title="Size" value={size === "Custom" ? `Made to your measurements, +${formatINR(CUSTOM_FIT_PRICE)}` : undefined}>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => <button key={v.id} type="button" aria-pressed={size === v.size} className={chip(size === v.size)} onClick={() => { setSize(v.size); setErr(null); }}>{v.size}</button>)}
          </div>
          {size === "Custom" && (
            <div className="mt-4 grid max-w-md grid-cols-3 gap-3">
              {MEASURES.map(([key, label]) => (
                <label key={key} className="text-[12px] text-stone">{label} (cm)
                  <input type="number" inputMode="decimal" min={MEASURE_RANGE.min} max={MEASURE_RANGE.max} value={measures[key]}
                    onChange={(e) => { setMeasures((m) => ({ ...m, [key]: e.target.value })); setErr(null); }} className="field-box mt-1 text-ink" />
                </label>
              ))}
            </div>
          )}
        </Group>

        <Group title="About you" value="Optional, helps our tailors advise you">
          <div className="flex flex-wrap gap-3" aria-label="Skin tone">
            {SKIN_TONES.map((t) => (
              <button key={t.name} type="button" title={t.name} aria-label={`Skin tone: ${t.name}`} aria-pressed={skinTone === t.name}
                onClick={() => setSkinTone(skinTone === t.name ? "" : t.name)}
                className={`size-9 rounded-full ring-offset-2 ring-offset-paper ${skinTone === t.name ? "ring-2 ring-lavender" : "ring-1 ring-ink/15"}`} style={{ background: t.hex }} />
            ))}
          </div>
          <label className="mt-4 block max-w-xs text-[12px] text-stone">Body type
            <select value={bodyType} onChange={(e) => setBodyType(e.target.value)} className="field-box mt-1 text-ink">
              <option value="">Prefer not to say</option>
              {BODY_TYPES.map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
        </Group>

        {variants.length === 0 ? (
          <p className="mt-8 rounded-2xl bg-mist p-5 text-[14px]">This design is not available to order just now.</p>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button type="button" onClick={() => add(false)} disabled={pending} className="btn-dark rounded-full">{pending ? "Adding…" : "Add to bag"}</button>
              <button type="button" onClick={() => add(true)} disabled={pending} className="btn-outline rounded-full">Buy now</button>
            </div>
            {err && <p className="mt-3 text-[13px] text-terracotta" role="alert">{err}</p>}
          </>
        )}
      </div>
    </div>
  );
}

function Group({ title, value, children }: { title: string; value?: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-7 border-t border-line pt-5">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="mb-3 text-[12px] uppercase tracking-[0.14em]">{title}{value && <span className="ml-2 text-[13px] normal-case tracking-normal text-stone">{value}</span>}</p>
      {children}
    </fieldset>
  );
}

function Chips({ title, options, value, onPick }: { title: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <Group title={title}>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => <button key={o} type="button" aria-pressed={value === o} className={chip(value === o)} onClick={() => onPick(o)}>{o}</button>)}
      </div>
    </Group>
  );
}
