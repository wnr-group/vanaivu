import Link from "next/link";
import Image from "next/image";
import { getFabric } from "@/lib/fabrics";
import { formatINR, imgUrl } from "@/lib/format";
import { SIZES, type Design } from "@/lib/stories";

/** Box card: framed photo, shape tags, key facts, then price and button. */
export function DesignCard({ design, price }: { design: Design; price: number }) {
  const standard = SIZES.filter((s) => s !== "Custom");
  const facts = [
    ["Fabrics", design.fabrics.map((f) => getFabric(f)?.name).join(", ")],
    ["Fit", `${standard[0]}–${standard.at(-1)} or custom`],
  ];

  return (
    <Link href={`/style-stories/${design.slug}`} className="group flex h-full flex-col rounded-[14px] border border-line bg-white p-2 transition-shadow duration-500 hover:shadow-[0_34px_60px_-34px_rgba(62,28,30,0.55)]">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[10px] bg-mist">
        <Image src={imgUrl(design.image, 700)} alt={design.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-105" />
      </span>

      <span className="flex flex-1 flex-col px-1 pb-0.5 pt-3">
        <span className="flex flex-wrap gap-1.5">
          {design.silhouette.split(" · ").map((tag) => <span key={tag} className="border border-gold/40 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-gold">{tag}</span>)}
        </span>
        <span className="mt-2.5 block font-serif text-[18px] leading-tight transition-colors group-hover:text-lavender">{design.name}</span>

        <span className="mt-2.5 grid gap-2 border-t border-line pt-2.5 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <span key={label} className="block">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-stone">{label}</span>
              <span className="mt-0.5 block text-[11px] leading-snug">{value}</span>
            </span>
          ))}
        </span>

        <span className="mt-auto block pt-3">
          <span className="block font-serif text-[18px]"><span className="mr-1.5 font-sans text-[12px] text-stone">From</span>{formatINR(price)}</span>
          <span className="mt-2.5 flex h-9 items-center justify-center rounded-[8px] bg-ink text-[10px] font-bold uppercase tracking-[0.18em] text-paper transition-colors duration-300 group-hover:bg-lavender">
            Customise &amp; buy
          </span>
        </span>
      </span>
    </Link>
  );
}
