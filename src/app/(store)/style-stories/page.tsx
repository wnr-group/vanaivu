import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { db } from "@/lib/db";
import { imgUrl } from "@/lib/format";
import { DESIGNS, STORIES, getDesign, productSlug } from "@/lib/stories";
import { DesignCard } from "./DesignCard";

export const metadata = { title: "Style Stories", description: "Explore VANAIVU outfits, make them your own and order them." };

const FLOW = [
  { title: "Explore", body: "Browse outfits across five stories." },
  { title: "Customise", body: "Change fabric, neckline, sleeves and length." },
  { title: "Order", body: "We stitch it for you and deliver it." },
];

// The three arched photos in the banner: left, centre (raised), right.
const COLLAGE = [
  { slug: "coral-evening", place: "mt-14", delay: "150ms" },
  { slug: "wine-bloom", place: "mb-14", delay: "0ms" },
  { slug: "moonlit-layers", place: "mt-24", delay: "300ms" },
];

export default async function StyleStories() {
  // The shop database holds the live price, so an edit in admin shows here too.
  const rows = await db.product.findMany({ where: { slug: { in: DESIGNS.map(productSlug) } }, select: { slug: true, price: true } });
  const prices = new Map(rows.map((r) => [r.slug, r.price]));

  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_30%,#a24b55,var(--color-lavender)_32%,var(--color-ink)_75%)] text-paper">
        {/* Large faint rings, echoing the arches. */}
        <span aria-hidden className="absolute -left-40 -top-40 size-[520px] rounded-full border border-peach/15" />
        <span aria-hidden className="absolute -left-24 -top-24 size-[360px] rounded-full border border-peach/10" />

        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="animate-fade-up">
            <p className="eyebrow flex items-center gap-3 text-peach"><span aria-hidden className="h-px w-10 bg-peach" />Style Stories</p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-[82px]">Made once.<br /><em className="italic text-peach">Make it yours.</em></h1>
            <p className="mt-6 max-w-md font-logo text-[23px] leading-snug text-mist">Pick an outfit you love, change what you like and we craft it to your choices.</p>
            <a href="#stories" className="btn-light mt-8 rounded-full">Explore the stories <ArrowDown size={15} strokeWidth={1.6} /></a>

            <ol className="mt-12 grid max-w-2xl gap-6 sm:grid-cols-3">
              {FLOW.map((step, i) => (
                <li key={step.title} className="border-t border-peach/35 pt-4">
                  <span className="font-logo text-[34px] italic leading-none text-peach">0{i + 1}</span>
                  <span className="mt-2 block font-serif text-xl">{step.title}</span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-paper/70">{step.body}</span>
                </li>
              ))}
            </ol>
          </div>

          <div aria-hidden className="grid grid-cols-3 items-center gap-3 lg:gap-5">
            {COLLAGE.map(({ slug, place, delay }) => (
              <div key={slug} className={`animate-fade-up rounded-full border border-peach/50 p-1.5 ${place}`} style={{ animationDelay: delay }}>
                <div className="relative aspect-[1/2] overflow-hidden rounded-full bg-mist">
                  <Image src={imgUrl(getDesign(slug)!.image, 600)} alt="" fill sizes="(min-width:1024px) 16vw, 33vw" loading="eager" className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav id="stories" aria-label="Stories" className="container-x scroll-mt-24 pt-12">
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-6 sm:gap-x-10">
          {STORIES.map((story) => (
            <li key={story.slug}>
              <a href={`#${story.slug}`} className="group block w-24 text-center sm:w-32">
                <span className="mx-auto block size-24 rounded-full bg-[conic-gradient(from_200deg,var(--color-peach),var(--color-lavender),var(--color-mauve),var(--color-peach))] p-[3px] transition-transform duration-500 ease-[var(--ease-lux)] group-hover:-translate-y-1.5 sm:size-32">
                  <span className="block size-full rounded-full bg-paper p-[3px]">
                    <span className="relative block size-full overflow-hidden rounded-full bg-mist">
                      <Image src={imgUrl(DESIGNS.find((x) => x.story === story.slug)!.image, 300)} alt="" fill sizes="128px" className="object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                    </span>
                  </span>
                </span>
                <span className="mt-3 block font-logo text-[19px] font-semibold leading-tight group-hover:text-lavender">{story.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {STORIES.map((story, i) => (
        <section key={story.slug} id={story.slug} aria-labelledby={`${story.slug}-h`} className={`scroll-mt-24 py-14 lg:py-20 ${i % 2 ? "bg-mist" : ""}`}>
          <div className="container-x">
            <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <h2 id={`${story.slug}-h`} className="font-serif text-3xl lg:text-5xl">{story.name}</h2>
              <p className="font-logo text-[22px] italic text-lavender">{story.line}</p>
            </header>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
              {DESIGNS.filter((d) => d.story === story.slug).map((d) => (
                <li key={d.slug} className="reveal">
                  <DesignCard design={d} price={prices.get(productSlug(d)) ?? d.price} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
