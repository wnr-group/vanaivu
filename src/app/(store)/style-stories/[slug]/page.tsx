import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";
import { DESIGNS, SIZES, getDesign, getStory, productSlug } from "@/lib/stories";
import { Customiser } from "./Customiser";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const design = getDesign((await params).slug);
  return design ? { title: `${design.name} | Style Stories`, description: design.alt } : {};
}

export default async function DesignPage({ params }: Props) {
  const design = getDesign((await params).slug);
  if (!design) notFound();
  const story = getStory(design.story);
  const product = await db.product.findUnique({
    where: { slug: productSlug(design) },
    select: { price: true, published: true, variants: { select: { id: true, size: true } } },
  });
  // Unpublishing in admin takes a design off sale.
  const variants = product?.published
    ? SIZES.flatMap((size) => product.variants.filter((v) => v.size === size))
    : [];
  const others = DESIGNS.filter((d) => d.story === design.story && d.slug !== design.slug);

  return (
    <>
      <div className="container-x pt-8">
        <Link href={`/style-stories#${story.slug}`} className="inline-flex items-center gap-2 text-[13px] text-stone hover:text-lavender"><ArrowLeft size={15} strokeWidth={1.5} /> {story.name}</Link>
      </div>

      {/* Keyed, so moving to another design starts with fresh choices. */}
      <Customiser key={design.slug} design={design} storyName={story.name} price={product?.price ?? design.price} variants={variants} />

      <section className="container-x pt-20" aria-labelledby="more-h">
        <h2 id="more-h" className="font-serif text-3xl">More from {story.name}</h2>
        <ul className="mt-6 flex flex-wrap gap-5">
          {others.map((d) => (
            <li key={d.slug}><Link href={`/style-stories/${d.slug}`} className="inline-block rounded-full bg-mist px-5 py-3 text-[14px] hover:bg-lavender hover:text-paper">{d.name}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
