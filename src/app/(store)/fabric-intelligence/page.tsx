import Link from "next/link";
import { AssetImage } from "@/components/brand/AssetImage";
import { ArrowRight, Layers, Scissors, Shirt } from "lucide-react";
import { FABRICS } from "@/lib/fabrics";

export const metadata = { title: "Fabric Intelligence" };

// The three-step flow, worded as in the content document.
const FLOW = [
  { icon: Layers, title: "Explore fabrics", body: "Search Cotton, Crepe, Organza, Linen or any individual variety.", href: "#fabrics" },
  { icon: Shirt, title: "Choose a garment", body: "See recommended kurtis, dresses, co-ord sets, skirts, palazzos and other categories.", href: "/silhouettes" },
  { icon: Scissors, title: "Customize", body: "Select a silhouette, neckline, sleeves, lining, embellishments and other design features compatible with the fabric.", href: "/silhouettes" },
];

export default function FabricIntelligence() {
  return (
    <>
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-ink text-paper lg:min-h-[520px]">
        <AssetImage name="fabric-banner" label="Fabric Intelligence banner" alt="Fabrics" sizes="100vw" eager tone="dark" note="right" className="object-right" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-transparent" />
        <div className="container-x relative py-16">
          <p className="eyebrow text-peach">Fabric Intelligence</p>
          <h1 className="display mt-5 max-w-2xl text-[40px] leading-[1.12] sm:text-[54px] lg:text-[64px]">
            Every fabric has a story. <em className="italic text-mauve">Find the one that tells yours!</em>
          </h1>
        </div>
      </section>

      <section className="container-x py-16 lg:py-20" aria-labelledby="hub-h">
        <h2 id="hub-h" className="sr-only">The fabric knowledge hub</h2>
        <p className="mx-auto max-w-3xl text-center font-logo text-[24px] leading-relaxed lg:text-[28px]">
          At VANAIVU, our fabric knowledge hub helps you understand each fabric, explore its varieties, see how it is made and dyed, learn how to care for it and discover which garments can be stitched from it.
        </p>

        <ol className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-10">
          {FLOW.map(({ icon: Icon, title, body, href }, i) => (
            <li key={title} className="relative">
              <Link href={href} className="group flex h-full items-start gap-5 rounded-[28px] bg-white p-7 shadow-[0_24px_50px_-36px_rgba(62,28,30,0.55)] transition-transform duration-500 hover:-translate-y-1">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-mist text-lavender transition-colors group-hover:bg-lavender group-hover:text-paper"><Icon size={24} strokeWidth={1.3} /></span>
                <span>
                  <span className="eyebrow block text-gold">Step {i + 1}</span>
                  <span className="mt-2 block font-serif text-2xl">{title}</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-stone">{body}</span>
                </span>
              </Link>
              {i < FLOW.length - 1 && (
                <span aria-hidden className="absolute -right-[38px] top-1/2 z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-full bg-peach text-ink lg:grid"><ArrowRight size={18} strokeWidth={1.8} /></span>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section id="fabrics" className="scroll-mt-24 bg-mist py-16 lg:py-20" aria-labelledby="fabrics-h">
        <div className="container-x">
          <h2 id="fabrics-h" className="text-center font-serif text-4xl lg:text-5xl">Explore <em className="italic text-lavender">fabrics</em></h2>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-10 lg:gap-x-12">
            {FABRICS.map((fabric) => (
              <li key={fabric.slug} className="w-[150px] text-center lg:w-[220px]">
                <Link href={`/fabric-intelligence/${fabric.slug}`} className="group block">
                  <span className="relative mx-auto block aspect-square overflow-hidden rounded-full border-4 border-white shadow-[0_24px_36px_-26px_rgba(62,28,30,0.7)] transition-all duration-500 group-hover:-translate-y-2 group-hover:border-peach">
                    <AssetImage name={`fabric-${fabric.slug}`} label={fabric.name} sizes="220px" note="none" className="transition-transform duration-700 group-hover:scale-125" />
                  </span>
                  <span className="mt-5 block font-serif text-2xl group-hover:text-lavender">{fabric.name}</span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-stone">{fabric.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-16 lg:py-20" aria-labelledby="cta-h">
        <div className="rounded-[40px] bg-[radial-gradient(circle_at_20%_20%,#a24b55,var(--color-lavender)_45%,var(--color-ink))] px-6 py-16 text-center text-paper">
          <h2 id="cta-h" className="font-logo text-4xl italic lg:text-5xl">Found your fabric?</h2>
          <p className="mt-4 text-[15px] text-paper/80">Choose a shape and make it yours.</p>
          <Link href="/silhouettes" className="btn-light mt-8 rounded-full">Choose a garment <ArrowRight size={16} strokeWidth={1.4} /></Link>
        </div>
      </section>
    </>
  );
}
