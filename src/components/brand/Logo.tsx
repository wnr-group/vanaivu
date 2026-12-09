import Image from "next/image";

const TAGLINE = "Designed by You, Crafted by Us";

/** Monogram beside the wordmark and tagline, for headers and bars. Scales with the font size set in `className`. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-logo font-semibold leading-none ${className}`}>
      <Image src="/brand/vanaivu-mark.png" alt="" width={72} height={72} unoptimized loading="eager" className="size-[2.4em] shrink-0 rounded-full" />
      <span className="flex flex-col items-center gap-[0.2em]">
        {/* The left padding offsets the trailing letter spacing, so the name centres over the tagline. */}
        <span className="pl-[0.22em] tracking-[0.22em]">VANAIVU</span>
        <span className="whitespace-nowrap text-[max(0.5em,9px)] italic text-gold">{TAGLINE}</span>
      </span>
    </span>
  );
}

/** The complete logo with name and tagline, for places with room to show it. */
export function FullLogo({ className = "" }: { className?: string }) {
  return <Image src="/brand/vanaivu-logo.png" alt={`VANAIVU. ${TAGLINE}.`} width={96} height={96} unoptimized className={`rounded-2xl ${className}`} />;
}
