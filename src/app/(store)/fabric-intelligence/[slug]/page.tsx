import Link from "next/link";
import { AssetImage } from "@/components/brand/AssetImage";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FABRICS, getFabric } from "@/lib/fabrics";
import { FabricChapters } from "./FabricChapters";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FABRICS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const fabric = getFabric((await params).slug);
  return fabric ? { title: `${fabric.name} | Fabric Intelligence`, description: fabric.line } : {};
}

export default async function FabricPage({ params }: Props) {
  const fabric = getFabric((await params).slug);
  if (!fabric) notFound();

  return (
    <>
      <section className="container-x pt-8">
        <Link href="/fabric-intelligence#fabrics" className="inline-flex items-center gap-2 text-[13px] text-stone hover:text-lavender"><ArrowLeft size={15} strokeWidth={1.5} /> All fabrics</Link>
        <div className="mt-5 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] lg:aspect-[16/11]">
            <AssetImage name={`fabric-${fabric.slug}`} label={`${fabric.name} fabric`} alt={`${fabric.name} fabric`} sizes="(min-width:1024px) 50vw, 100vw" eager />
          </div>
          <div>
            <p className="eyebrow text-gold">Fabric Intelligence</p>
            <h1 className="mt-4 font-serif text-5xl lg:text-7xl">{fabric.name}</h1>
            <p className="mt-5 font-logo text-[26px] italic leading-snug text-lavender">{fabric.line}</p>
            <ul className="mt-7 flex flex-wrap gap-3">
              {fabric.tags.map((tag) => <li key={tag} className="rounded-full bg-mist px-4 py-2 text-[13px]">{tag}</li>)}
            </ul>
            <Link href="/silhouettes" className="btn-dark mt-9 rounded-full">Design with {fabric.name.toLowerCase()} <ArrowRight size={16} strokeWidth={1.4} /></Link>
          </div>
        </div>
      </section>

      {/* Keyed, so moving to another fabric starts again at the first chapter. */}
      <FabricChapters key={fabric.slug} fabric={fabric} />

      <section className="bg-mist py-12" aria-labelledby="more-h">
        <div className="container-x">
          <h2 id="more-h" className="text-center font-serif text-3xl">Explore other fabrics</h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-6">
            {FABRICS.filter((f) => f.slug !== fabric.slug).map((f) => (
              <li key={f.slug}>
                <Link href={`/fabric-intelligence/${f.slug}`} className="group block w-24 text-center">
                  <span className="relative mx-auto block size-20 overflow-hidden rounded-full border-2 border-white group-hover:border-peach">
                    <AssetImage name={`fabric-${f.slug}`} label={f.name} sizes="80px" note="none" />
                  </span>
                  <span className="mt-2 block text-[13px] group-hover:text-lavender">{f.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
