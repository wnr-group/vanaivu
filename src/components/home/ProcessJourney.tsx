"use client";
import { AssetImage } from "@/components/brand/AssetImage";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const STEPS: { title: string; body: string; alt: string }[] = [
  {
    title: "Design your outfit",
    body: "Design your outfit your way with complete freedom and creativity.",
    alt: "A designer sketching a gown beside fabric swatches",
  },
  {
    title: "Confirm & checkout",
    body: "We review, confirm and share the final design. Proceed to checkout and place your order.",
    alt: "Gown sketches and swatches being approved on a phone",
  },
  {
    title: "Crafting process",
    body: "Your outfit is handcrafted by skilled artisans with precision and care.",
    alt: "An artisan stitching rose silk on a sewing machine",
  },
  {
    title: "Quality check & confirm",
    body: "We check every detail and reconfirm the design and measurements with you.",
    alt: "Hands checking an embroidered garment with a measuring tape",
  },
  {
    title: "Shipment",
    body: "Carefully packed and shipped to ensure safe and timely delivery.",
    alt: "The finished outfit being packed in a ribboned box",
  },
  {
    title: "Delivery",
    body: "Your VANAIVU outfit arrives at your doorstep, made especially for you.",
    alt: "A woman receiving her gift box at the door",
  },
];

const STEP_MS = 3200;

/** The six steps as a curved carousel: the current one in the centre, its neighbours angled to either side. */
export function ProcessJourney() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, held]);

  // Choosing a step also pauses the rotation, until the pointer or focus leaves.
  const hold = (i: number) => { setHeld(true); setActive((i + STEPS.length) % STEPS.length); };

  const arrow = "absolute top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-lavender text-paper transition-colors hover:bg-ink";
  return (
    <div className="relative mt-10 h-[500px] [perspective:1400px]" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <ol>
        {STEPS.map(({ title, body, alt }, i) => {
          // Shortest way round from the centre card: -2 … 3.
          let d = (i - active + STEPS.length) % STEPS.length;
          if (d > 3) d -= STEPS.length;
          const far = Math.abs(d);
          return (
            <li key={title} aria-current={d === 0 ? "step" : undefined} onClick={() => hold(i)}
              style={{ transform: `translateX(calc(-50% + ${d * 82}%)) scale(${1 - far * 0.13}) rotateY(${d * -16}deg)`, zIndex: 10 - far, opacity: far > 2 ? 0 : 1 }}
              className="absolute left-1/2 top-0 h-[480px] w-[min(360px,76vw)] cursor-pointer overflow-hidden rounded-[32px] text-paper shadow-[0_34px_50px_-30px_rgba(62,28,30,0.8)] transition-all duration-700 ease-[var(--ease-lux)]">
              <AssetImage name={`process-${i + 1}`} label={`Step ${i + 1}: ${title}`} alt={alt} sizes="360px" tone="dark" note={d ? "none" : "top"} />
              <span aria-hidden className={`absolute inset-0 bg-gradient-to-t from-[#1f0c0e] via-[#1f0c0e]/45 to-transparent transition-opacity duration-700 ${d ? "opacity-55" : ""}`} />
              <div className={`absolute inset-x-0 bottom-0 p-7 text-center transition-all duration-500 ${d ? "translate-y-4 opacity-0" : "opacity-100 delay-300"}`}>
                <p className="eyebrow text-peach">Step {i + 1} of {STEPS.length}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight">{title}</h3>
                <p className="mt-3 font-logo text-[20px] leading-snug text-paper/90">{body}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <button type="button" aria-label="Previous step" onClick={() => hold(active - 1)} className={`${arrow} left-0`}><ChevronLeft size={22} /></button>
      <button type="button" aria-label="Next step" onClick={() => hold(active + 1)} className={`${arrow} right-0`}><ChevronRight size={22} /></button>
    </div>
  );
}
