import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Combine, Eye, Lightbulb, PencilLine, Ruler, MessagesSquare, Scissors, Shirt, SwatchBook } from "lucide-react";
import { FOUNDERS } from "@/lib/founders";
import { imgUrl } from "@/lib/format";

export const metadata = { title: "About Us" };

const [LARA, DORTHY] = FOUNDERS;

// Stock photo (Unsplash): dress sketches, fabric swatches, thread and scissors.
const BANNER = "https://images.unsplash.com/photo-1561822713-da02f57225b2";

const STARTING_POINTS = [
  { icon: PencilLine, title: "A sketch", note: "Perhaps you have drawn it." },
  { icon: Eye, title: "A design you saw", note: "Somewhere, and never forgot it." },
  { icon: Combine, title: "A mix of two", note: "This neckline, that silhouette." },
  { icon: Lightbulb, title: "Just an idea", note: "Living only in your mind." },
];

const OLD_WAY = [
  { icon: Ruler, title: "Measurements were taken" },
  { icon: SwatchBook, title: "Fabrics were chosen" },
  { icon: MessagesSquare, title: "Designs were discussed" },
  { icon: Scissors, title: "Patterns were prepared" },
  { icon: Shirt, title: "Skilled hands made it yours" },
];

const HANDS = "Cut, stitch, shape, finish and inspect.";

const AMBITIONS = [
  { title: "A bridge", body: "Between your imagination and the hands of skilled artisans." },
  { title: "For everyone", body: "Made-to-measure should not be reserved for luxury couture or special occasions." },
  { title: "A community", body: "Where talented tailors keep doing what they do best: creating with their hands." },
];

export default function AboutPage() {
  return (
    <>
      {/* Opening */}
      <header className="container-x pt-6">
        <div className="relative isolate overflow-hidden rounded-[40px] bg-ink px-6 py-24 text-center text-paper lg:py-36">
          <Image src={imgUrl(BANNER, 2000)} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
          {/* A wine tint over the photo keeps the headline easy to read. */}
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/80" />
          <p className="eyebrow text-peach">About VANAIVU</p>
          <h1 className="mx-auto mt-6 max-w-4xl font-serif text-5xl leading-[1.1] lg:text-7xl">You should have the freedom to <em className="italic text-peach">create what you wear.</em></h1>
          <nav aria-label="Founder stories" className="mt-12 flex flex-wrap justify-center gap-3">
            {FOUNDERS.map((f) => (
              <a key={f.id} href={`#${f.id}`} className="rounded-full border border-paper/40 px-6 py-3 text-[13px] transition-colors duration-300 hover:border-peach hover:bg-peach hover:text-ink">{f.name}&apos;s story</a>
            ))}
          </nav>
        </div>
      </header>

      {/* Lara: the idea */}
      <section id={LARA.id} className="scroll-mt-24" aria-labelledby="lara-h">
        <Chapter id="lara-h" number="01" name={LARA.name} title={LARA.title} />

        <div className="container-x mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Photo src={LARA.image} alt={LARA.alt} />
          <div>
            <p className="eyebrow text-gold">We have all had that moment</p>
            <blockquote className="mt-6 font-logo text-4xl italic leading-tight lg:text-6xl">“I wish I could have this made <span className="text-lavender">exactly the way I want.”</span></blockquote>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["A neckline", "A sleeve", "A fabric", "A colour", "A silhouette"].map((t) => <li key={t} className="rounded-full border border-gold/50 px-4 py-2 font-logo text-lg">{t}</li>)}
            </ul>
            <p className="mt-10 font-serif text-2xl leading-snug">Fashion asked us to choose from what already exists. <em className="italic text-lavender">We wanted to change that.</em></p>
          </div>
        </div>

        <div className="container-x mt-24">
          <h3 className="text-center font-serif text-3xl lg:text-5xl">Start from <em className="italic text-lavender">anywhere</em></h3>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STARTING_POINTS.map(({ icon: Icon, title, note }) => (
              <li key={title} className="reveal rounded-[28px] bg-mist px-6 py-10 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-white text-lavender"><Icon size={26} strokeWidth={1.3} /></span>
                <p className="mt-6 font-serif text-2xl">{title}</p>
                <p className="mt-2 font-logo text-[19px] italic text-stone">{note}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-x mt-20 text-center">
          <p className="font-logo text-6xl italic text-lavender lg:text-8xl">{LARA.quote}</p>
          <ul className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-10">
            {["No fashion terminology", "No pattern drafting", "No sewing machine"].map((t) => <li key={t} className="eyebrow text-stone">{t}</li>)}
          </ul>
          <p className="mt-6 font-serif text-2xl">Just know what you want to wear.</p>
        </div>

        <div className="container-x mt-20 grid gap-5 lg:grid-cols-2">
          <Statement eyebrow="Technology" line="It should make creating easier, never replace the creativity behind it." />
          <Statement eyebrow="Craft" line="Your design doesn't disappear into a screen. It becomes real." dark />
        </div>

        <Pledge by={LARA.name} text={LARA.promise} note="Every garment is a reflection of the person who imagined it." />
      </section>

      {/* Dorthy: the craft */}
      <section id={DORTHY.id} className="scroll-mt-24" aria-labelledby="dorthy-h">
        <Chapter id="dorthy-h" number="02" name={DORTHY.name} title={DORTHY.title} />

        <div className="container-x mt-14 text-center">
          <p className="eyebrow text-gold">Before the rack and the cart</p>
          <p className="mx-auto mt-6 max-w-3xl font-logo text-4xl italic leading-tight lg:text-6xl">“{DORTHY.quote}”</p>
        </div>

        <ol className="container-x mt-14 grid gap-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {OLD_WAY.map(({ icon: Icon, title }, i) => (
            <li key={title} className="reveal relative text-center">
              {/* The thread that joins one step to the next. */}
              {i > 0 && <span aria-hidden className="absolute right-[calc(50%+48px)] top-10 hidden w-[calc(100%-80px)] border-t border-dashed border-gold/60 lg:block" />}
              <span className="mx-auto grid size-20 place-items-center rounded-full border border-gold/60 text-lavender"><Icon size={28} strokeWidth={1.2} /></span>
              <p className="mx-auto mt-4 max-w-[180px] font-logo text-xl leading-snug">{title}</p>
            </li>
          ))}
        </ol>

        <div className="container-x mt-20">
          <div className="reveal grid overflow-hidden rounded-[32px] bg-ink text-paper lg:grid-cols-2">
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center sm:px-12">
              <p className="eyebrow text-peach">You decide</p>
              <p className="mt-5 font-serif text-3xl leading-snug lg:text-5xl">The design. The details.<br /><em className="italic text-peach">The feel.</em></p>
              <span aria-hidden className="mt-9 flex w-40 items-center gap-3">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-peach" />
                <span className="size-2 rotate-45 bg-peach" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-peach" />
              </span>
              <p className="eyebrow mt-9 text-peach">Then our artisans take over</p>
              <p className="mt-4 max-w-md font-logo text-3xl italic leading-relaxed">{HANDS}</p>
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-paper/70">Technology brings the convenience. It can never replace human craftsmanship.</p>
            </div>
            <div className="relative min-h-[340px] lg:order-first lg:min-h-[520px]">
              <Image src={imgUrl(DORTHY.image, 1100)} alt={DORTHY.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        <ul className="container-x mt-24 grid gap-5 lg:grid-cols-3">
          {AMBITIONS.map((a) => (
            <li key={a.title} className="reveal rounded-[32px] border border-gold/40 p-10 text-center">
              <p className="eyebrow text-gold">{a.title}</p>
              <p className="mt-5 font-logo text-2xl leading-snug">{a.body}</p>
            </li>
          ))}
        </ul>

        <Pledge by={DORTHY.name} text={DORTHY.promise} note="Something that starts with you, carefully brought to life by someone, somewhere." />
      </section>

      {/* Closing invitation */}
      <section className="container-x pt-24 text-center">
        <p className="font-logo text-3xl italic lg:text-5xl">This is the future we imagine for VANAIVU.</p>
        <Link href="/silhouettes" className="btn-dark mt-9 rounded-full">Start designing <ArrowRight size={16} strokeWidth={1.4} /></Link>
      </section>
    </>
  );
}

function Chapter({ id, number, name, title }: { id: string; number: string; name: string; title: string }) {
  return (
    <header className="container-x pt-24 text-center lg:pt-32">
      <p aria-hidden className="font-logo text-7xl italic text-gold/60">{number}</p>
      <p className="eyebrow mt-3 text-gold">From the founder&apos;s desk · {name}</p>
      <h2 id={id} className="mt-4 font-serif text-4xl lg:text-6xl">{title}</h2>
    </header>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full overflow-hidden rounded-[24px] bg-mist">
      <Image src={imgUrl(src, 1100)} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

function Statement({ eyebrow, line, dark }: { eyebrow: string; line: string; dark?: boolean }) {
  return (
    <div className={`reveal rounded-[32px] p-10 lg:p-14 ${dark ? "bg-ink text-paper" : "bg-mist"}`}>
      <p className="eyebrow text-gold">{eyebrow}</p>
      <p className="mt-5 font-serif text-2xl leading-snug lg:text-3xl">{line}</p>
    </div>
  );
}

function Pledge({ by, text, note }: { by: string; text: string; note: string }) {
  return (
    <div className="container-x mt-24">
      <div className="border-y border-gold/40 py-14 text-center">
        <p className="eyebrow text-gold">{by}&apos;s promise</p>
        <p className="mt-5 font-serif text-3xl italic text-lavender lg:text-5xl">“{text}”</p>
        <p className="mt-5 font-logo text-xl text-stone">{note}</p>
      </div>
    </div>
  );
}
