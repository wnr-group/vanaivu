"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    image: "/brand/banner-desk.jpg",
    alt: "A gown sketch on a tailor's desk with measuring tape, gold scissors and embroidered silk",
    lines: ["Your idea.", "Our craft."],
    accent: "Your Vanaivu.",
    body: "You imagine it. We craft it with love, just for you.",
    cta: { label: "Start designing", href: "/silhouettes" },
  },
  {
    image: "/brand/banner-fabric.jpg",
    alt: "Rolls of wine, rose and ivory fabric with gold embroidery",
    lines: ["Every fabric", "has a story."],
    accent: "Find yours!",
    body: "Explore each fabric and discover which garments can be stitched from it.",
    cta: { label: "Explore fabrics", href: "/fabric-intelligence" },
  },
  {
    image: "/brand/banner-finished.jpg",
    alt: "A woman in an embroidered rose gown beside a dress form and its framed sketch",
    lines: ["From your sketch", "to your"],
    accent: "wardrobe.",
    body: "Every outfit is custom made just for you.",
    cta: { label: "See style stories", href: "/style-stories" },
  },
];

const INTERVAL_MS = 6000;

export function HeroBanners() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n: number) => setIndex((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, paused]);

  return (
    <section className="relative bg-ink text-paper" aria-roledescription="carousel" aria-label="Highlights"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      {/* Slides share one grid cell, so the tallest sets the height. */}
      <div className="grid">
        {SLIDES.map((s, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          const active = i === index;
          return (
            <div key={s.image} inert={!active} className={`relative col-start-1 row-start-1 flex flex-col transition-opacity duration-1000 lg:min-h-[680px] lg:justify-center ${active ? "opacity-100" : "opacity-0"}`}>
              <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
                <Image src={s.image} alt={s.alt} fill sizes="100vw" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="object-cover object-right" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink/85 lg:via-ink/30 lg:to-transparent" />
              </div>
              <div className="container-x relative pb-20 pt-6 lg:py-20">
                <Heading className="display text-[44px] leading-[1.08] sm:text-[60px] xl:text-[76px]">
                  {s.lines.map((line) => <span key={line} className="block">{line}</span>)}
                  <em className="block italic text-mauve">{s.accent}</em>
                </Heading>
                <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-paper/85">{s.body}</p>
                <Link href={s.cta.href} className="btn-dark mt-8 rounded-full">{s.cta.label} <ArrowRight size={16} strokeWidth={1.4} /></Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="container-x absolute inset-x-0 bottom-6 flex items-center justify-between">
        <div className="flex gap-2">
          {SLIDES.map((s, i) => (
            <button key={s.image} type="button" onClick={() => go(i)} aria-label={`Show banner ${i + 1}`} aria-current={i === index} className="py-3">
              <span className={`block h-[3px] rounded-full transition-all duration-500 ${i === index ? "w-12 bg-paper" : "w-6 bg-paper/40"}`} />
            </button>
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous banner" className="grid size-11 place-items-center rounded-full border border-paper/50 bg-ink/30 hover:bg-paper hover:text-ink transition-colors"><ChevronLeft size={20} strokeWidth={1.4} /></button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next banner" className="grid size-11 place-items-center rounded-full border border-paper/50 bg-ink/30 hover:bg-paper hover:text-ink transition-colors"><ChevronRight size={20} strokeWidth={1.4} /></button>
        </div>
      </div>
    </section>
  );
}
