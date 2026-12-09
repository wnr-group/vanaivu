import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { PICTURES } from "@/lib/assets";

type Props = {
  /** Picture name from lib/assets.ts. */
  name: string;
  /** What belongs here, shown on the placeholder. */
  label: string;
  alt?: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  tone?: "light" | "dark";
  /** Where the placeholder's note sits, to keep clear of text laid over the picture. */
  note?: "center" | "top" | "right" | "none";
};

const NOTE = { center: "items-center justify-center", top: "items-center justify-start pt-14", right: "items-end justify-center pr-[8%]", none: "items-center justify-center" };

/** The supplied picture, or a labelled placeholder. Fills its parent, which must be positioned. */
export function AssetImage({ name, label, alt = "", sizes, className = "", eager, tone = "light", note = "center" }: Props) {
  const src = PICTURES[name];
  if (src) return <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={`object-cover ${className}`} />;

  const dark = tone === "dark";
  return (
    <span role={note === "none" ? undefined : "img"} aria-label={note === "none" ? undefined : `Picture to come: ${label}`} aria-hidden={note === "none" || undefined}
      className={`absolute inset-0 flex flex-col gap-2 ${NOTE[note]} ${dark ? "bg-[repeating-linear-gradient(135deg,var(--color-cocoa)_0_18px,#612730_18px_36px)] text-paper/80" : "bg-[repeating-linear-gradient(135deg,var(--color-mist)_0_18px,#efd8d3_18px_36px)] text-lavender"}`}>
      <ImageIcon aria-hidden size={note === "none" ? 20 : 30} strokeWidth={1.2} />
      {note !== "none" && (
        <span className={`max-w-[240px] rounded-xl border border-dashed px-4 py-2 text-center text-[12px] leading-snug ${dark ? "border-paper/40 bg-ink/40" : "border-lavender/40 bg-paper/90"}`}>
          <span className="block font-bold uppercase tracking-[0.14em]">Picture to come</span>
          {label}
        </span>
      )}
    </span>
  );
}
