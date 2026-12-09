import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Heart, HeartHandshake, ShieldCheck, UserRound } from "lucide-react";
import { db } from "@/lib/db";
import { imgUrl } from "@/lib/format";
import { HeroBanners } from "@/components/home/HeroBanners";
import { ProcessJourney } from "@/components/home/ProcessJourney";

const PROMISES = [
  { icon: HeartHandshake, title: "Made especially for you", body: "Every outfit is custom made just for you." },
  { icon: UserRound, title: "Skilled artisans", body: "Crafted by experienced artisans with passion." },
  { icon: Award, title: "Quality you can trust", body: "Strict quality checks for a perfect outfit." },
  { icon: ShieldCheck, title: "Safe & reliable", body: "Secure packaging and on-time delivery." },
  { icon: Heart, title: "Designed by you, crafted by us", body: "Your vision, our commitment." },
];

const VALUES = ["Personalization", "Craftsmanship", "Creativity", "Thoughtful fashion"];

// Catalogue photographs standing in until the brand's own are ready.
const PHOTOS = {
  gown: "seraphine-embroidered-gown",
  saree: "temple-border-silk-saree",
  drape: "banarasi-silk-saree",
  ivory: "chikankari-anarkali",
};

// From the owner's desk: one card per business idea, left and right.
// Stand-in wording (from the Brand Guidelines) and stock pictures. Replace them when the client sends the final ones.
// The left card is light with its picture below the text; the right card is dark with its picture above.
const OWNER_DESK = [
  {
    title: "Fashion made personal",
    body: "Every woman has her own sense of style, comfort and creativity. VANAIVU gives her the freedom to take part in designing what she wears, and brings that vision to life through thoughtful craftsmanship and tailoring.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e",
    card: "bg-mist text-ink",
    picture: "order-last",
  },
  {
    title: "Between ready-made and designer",
    body: "VANAIVU bridges the gap between ready-made fashion and personalised clothing, with fit, fabric selection and your own part in the design process at the heart of every outfit.",
    // A stock portrait, distinct from the clothing rail on the left.
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae",
    card: "bg-ink text-paper",
    picture: "order-first",
  },
];

export default async function Home() {
  const rows = await db.product.findMany({
    where: { slug: { in: Object.values(PHOTOS) } },
    select: { slug: true, images: { orderBy: { sortOrder: "asc" }, take: 1, select: { url: true } } },
  });
  const photo = (key: keyof typeof PHOTOS) => rows.find((r) => r.slug === PHOTOS[key])?.images[0]?.url;

  return (
    <>
      <HeroBanners />

      {/* Design it your way */}
      <section className="container-x pt-20 lg:pt-24" aria-labelledby="create-h">
        <header className="reveal text-center">
          <p className="eyebrow text-gold">Create your outfit</p>
          <h2 id="create-h" className="mt-4 font-serif text-4xl lg:text-6xl">Design it <em className="italic text-lavender">your way</em></h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-stone">Fashion made personal: choose the shape, the fabric and every detail.</p>
        </header>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Tile href="/silhouettes" src={photo("gown")} alt="An embroidered wine gown" title="Silhouettes" note="Eight shapes to begin with" className="min-h-[600px] lg:col-span-4 lg:row-span-2" />

          <Link href="/fabric-intelligence" className="reveal group relative flex min-h-[380px] items-end overflow-hidden rounded-[32px] bg-ink p-8 text-paper lg:col-span-8 lg:p-10">
            <Image src="/brand/tile-fabric.jpg" alt="Rose and wine silk with gold embroidery draped across a wooden table" fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover object-[center_60%] transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-110" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/45 to-transparent" />
            <span aria-hidden className="absolute inset-3 rounded-[22px] border border-peach/0 transition-colors duration-700 group-hover:border-peach/70" />
            <span className="relative w-full">
              <h3 className="font-serif text-3xl lg:text-4xl">Fabric Intelligence</h3>
              <span className="mt-3 block max-w-md font-logo text-[24px] italic leading-snug text-mist">Every fabric has a story. Find the one that tells yours!</span>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-[13px] text-ink transition-colors duration-500 group-hover:bg-peach">
                Discover our fabrics <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </span>
          </Link>

          <Tile href="/style-stories" src={photo("saree")} alt="A woman in an orange silk saree" title="Style Stories" note="Looks to inspire yours" className="min-h-[440px] lg:col-span-4" />

          <Tile href="/silhouettes" src="https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03" alt="A woman in a flowing wine-red dress" title="Make it yours" note="You decide every detail." className="min-h-[440px] lg:col-span-4" />
        </div>
      </section>

      {/* Product vision */}
      <section className="container-x grid items-center gap-14 pt-24 lg:grid-cols-2 lg:gap-20 lg:pt-32" aria-labelledby="vision-h">
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[600px]">
          <div className="absolute left-0 top-0 h-[84%] w-[66%] overflow-hidden rounded-t-full bg-mist">
            {photo("drape") && <Image src={imgUrl(photo("drape")!, 900)} alt="A woman in a silk saree with a gold border" fill sizes="400px" className="object-cover" />}
          </div>
          <div className="absolute bottom-0 right-0 h-[60%] w-[52%] overflow-hidden rounded-b-full border-8 border-paper bg-mist">
            {photo("ivory") && <Image src={imgUrl(photo("ivory")!, 700)} alt="" fill sizes="320px" className="object-cover" />}
          </div>
        </div>
        <div>
          <p className="eyebrow text-gold">Our vision</p>
          <h2 id="vision-h" className="mt-4 font-serif text-4xl leading-[1.1] lg:text-6xl">Wear what you <em className="italic text-lavender">truly imagine.</em></h2>
          <p className="mt-8 font-logo text-[22px] leading-[1.6] lg:text-[25px]">
            Vanaivu envisions a future where everyone has the freedom to wear what they truly imagine—where personal style is not restricted by ready-made collections, standard sizes, or seasonal trends.
          </p>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-stone">
            We bring together human creativity, skilled tailoring and technology to make personalized fashion accessible, simple and meaningful.
          </p>
          <ul className="mt-10 grid max-w-xl grid-cols-2 gap-3">
            {VALUES.map((v) => <li key={v} className="rounded-2xl bg-mist px-5 py-4 font-logo text-xl font-semibold">{v}</li>)}
          </ul>
        </div>
      </section>

      {/* From the owner's desk */}
      <section className="container-x pt-24 lg:pt-32" aria-labelledby="owner-h">
        <h2 id="owner-h" className="text-center font-serif text-4xl lg:text-6xl">From the owner&apos;s <em className="italic text-lavender">desk</em></h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-10">
          {OWNER_DESK.map((panel) => (
            <article key={panel.title} className={`flex flex-col overflow-hidden rounded-[32px] ${panel.card}`}>
              <div className="flex-1 p-8 sm:p-12">
                <h3 className="font-serif text-3xl lg:text-4xl">{panel.title}</h3>
                <p className="mt-5 font-logo text-[22px] leading-[1.6] opacity-90">{panel.body}</p>
              </div>
              <div className={`relative h-[380px] ${panel.picture}`}>
                <Image src={imgUrl(panel.image, 1200)} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[center_25%]" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process flow */}
      <section className="container-x overflow-hidden py-20 lg:py-24" aria-labelledby="process-h">
        <header className="text-center">
          <p className="eyebrow text-gold">How it works</p>
          <h2 id="process-h" className="mt-4 font-serif text-4xl lg:text-6xl">Six steps to <em className="italic text-lavender">your outfit</em></h2>
        </header>
        <ProcessJourney />
      </section>

      {/* Promises */}
      <section className="bg-mist" aria-label="Our promise">
        <ul className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
          {PROMISES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-lavender"><Icon size={22} strokeWidth={1.3} /></span>
              <div>
                <h3 className="font-logo text-[19px] font-semibold leading-tight">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-stone">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Closing invitation */}
      <section className="container-x pt-24" aria-labelledby="cta-h">
        <div className="rounded-[40px] bg-[radial-gradient(circle_at_20%_20%,#a24b55,var(--color-lavender)_45%,var(--color-ink))] px-6 py-20 text-center text-paper">
          <h2 id="cta-h" className="font-logo text-4xl italic lg:text-6xl">Designed by you, crafted by us.</h2>
          <p className="mt-5 text-[15px] text-paper/80">Your outfit begins with an idea.</p>
          <Link href="/silhouettes" className="btn-light mt-9 rounded-full">Start designing <ArrowRight size={16} strokeWidth={1.4} /></Link>
        </div>
      </section>
    </>
  );
}

function TileHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="font-serif text-3xl">{title}</h3>
        <p className="mt-2 text-[14px] opacity-75">{note}</p>
      </div>
      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-current transition-all duration-500 group-hover:rotate-45 group-hover:border-peach group-hover:bg-peach group-hover:text-ink"><ArrowUpRight size={20} strokeWidth={1.4} /></span>
    </div>
  );
}

function Tile({ href, src, alt, title, note, className }: { href: string; src?: string; alt: string; title: string; note: string; className: string }) {
  return (
    <Link href={href} className={`reveal group relative flex flex-col justify-end overflow-hidden rounded-[32px] bg-ink p-8 text-paper ${className}`}>
      {src && <Image src={imgUrl(src, 900)} alt={alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover object-[center_20%] transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-110" />}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
      {/* Fine inner frame that appears on hover. */}
      <span aria-hidden className="absolute inset-3 rounded-[22px] border border-peach/0 transition-colors duration-700 group-hover:border-peach/70" />
      <span className="relative"><TileHeading title={title} note={note} /></span>
    </Link>
  );
}
