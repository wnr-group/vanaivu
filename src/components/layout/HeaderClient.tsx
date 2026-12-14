"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, User, ShoppingBag, Menu, X } from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { Logo } from "@/components/brand/Logo";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Style Stories", href: "/style-stories" },
  { label: "Silhouettes", href: "/silhouettes" },
  { label: "Fabric Intelligence", href: "/fabric-intelligence" },
  { label: "About Us", href: "/about" },
];

type Props = { bagCount: number; user: { name: string; role: string } | null };

const ICON_BUTTON = "relative grid size-11 place-items-center rounded-full border border-gold/50 bg-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper hover:shadow-[0_10px_18px_-10px_rgba(62,28,30,0.8)]";

export function HeaderClient({ bagCount, user }: Props) {
  const pathname = usePathname();
  const { openBag, menuOpen, setMenu } = useUI();
  const account = user ? { label: "Account", href: "/account" } : { label: "Login", href: "/account/login" };
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => { setMenu(false); }, [pathname, setMenu]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      // Two thresholds, so shrinking the bar cannot make it flicker between sizes.
      setScrolled((was) => (was ? y > 10 : y > 80));
      if (progress.current) progress.current.style.transform = `scaleX(${room > 0 ? Math.min(1, y / room) : 0})`;
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, [pathname]);

  return (
    <>
      <header className={`sticky top-0 z-40 backdrop-blur-xl transition-[background-color,box-shadow] duration-500 ${scrolled ? "bg-[#fdfaf8]/85 shadow-[0_18px_34px_-24px_rgba(62,28,30,0.6)]" : "bg-gradient-to-r from-mist via-[#fdfaf8] to-mist"}`}>
        <div className={`container-x flex items-center justify-between gap-4 transition-[height] duration-500 ${scrolled ? "h-[60px] lg:h-[68px]" : "h-[68px] lg:h-[78px]"}`}>
          <Link href="/" aria-label="VANAIVU home" className="shrink-0 transition-transform duration-500 hover:scale-[1.03]"><Logo className="text-[19px] sm:text-[24px] xl:text-[27px]" /></Link>

          <NavLinks isActive={isActive} />

          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/silhouettes" className="group relative mr-1 hidden h-11 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-lavender to-cocoa px-6 text-[14px] text-paper shadow-[0_14px_24px_-14px_rgba(135,56,63,0.9)] transition-transform duration-300 hover:-translate-y-0.5 xl:flex">
              {/* A band of light that sweeps across on hover. */}
              <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 transition-[left] duration-700 group-hover:left-[130%]" />
              <span className="relative">Start Designing</span>
              <ArrowRight size={16} strokeWidth={1.5} className="relative transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href={account.href} title={account.label} aria-label={account.label} className={ICON_BUTTON}>
              <User size={19} strokeWidth={1.4} />
            </Link>
            <button onClick={openBag} title="Cart" aria-label={`Cart, ${bagCount} items`} className={ICON_BUTTON}>
              <ShoppingBag size={19} strokeWidth={1.4} />
              {bagCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lavender px-1 text-[11px] text-paper ring-2 ring-paper">{bagCount > 99 ? "99+" : bagCount}</span>}
            </button>
            <button className="-mr-2 p-2 lg:hidden" aria-label="Open menu" onClick={() => setMenu(true)}><Menu size={22} strokeWidth={1.3} /></button>
          </div>
        </div>
        {/* Gold hairline, with a line over it showing how far down the page you are. */}
        <div aria-hidden className="relative h-[2px]">
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div ref={progress} style={{ transform: "scaleX(0)" }} className="absolute inset-0 origin-left bg-gradient-to-r from-gold via-peach to-lavender" />
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenu(false)} items={[...NAV, account]} />
    </>
  );
}

/** Desktop links in spaced capitals, with a gold underline that glides to the link you point at. */
function NavLinks({ isActive }: { isActive: (href: string) => boolean }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const highlight = useRef<HTMLLIElement>(null);
  const activeIndex = NAV.findIndex((it) => isActive(it.href));
  const lit = hovered ?? activeIndex;

  useEffect(() => {
    const ul = list.current, mark = highlight.current;
    if (!ul || !mark) return;
    const place = () => {
      const link = ul.querySelectorAll("a")[lit];
      mark.style.opacity = link ? "1" : "0";
      if (!link) return;
      mark.style.width = `${link.offsetWidth}px`;
      mark.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(ul);
    return () => observer.disconnect();
  }, [lit]);

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul ref={list} onMouseLeave={() => setHovered(null)} className="relative flex items-center gap-1 2xl:gap-3">
        {/* The underline: a fading gold line with a small diamond at its centre. */}
        <li ref={highlight} aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-2 opacity-0 transition-all duration-500 ease-[var(--ease-lux)]">
          <span className="absolute inset-x-3 top-1/2 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <span className="absolute left-1/2 top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold ring-4 ring-paper" />
        </li>
        {NAV.map((it, i) => (
          <li key={it.href}>
            <Link href={it.href} aria-current={isActive(it.href) ? "page" : undefined} onMouseEnter={() => setHovered(i)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}
              className={`block whitespace-nowrap px-2 pb-3.5 pt-2 text-[12px] font-bold uppercase tracking-[0.08em] transition-colors duration-300 2xl:px-4 2xl:text-[15px] 2xl:tracking-[0.14em] ${i === lit ? "text-lavender" : "text-ink"}`}>
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function MobileNav({ open, onClose, items }: { open: boolean; onClose: () => void; items: { label: string; href: string }[] }) {
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  if (!open) return null;
  return (
    <div className="lg:hidden fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-ink/40 animate-fade" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-[88%] max-w-sm bg-paper flex flex-col animate-[fade-up_0.4s_var(--ease-lux)]">
        <div className="flex items-center justify-between h-[72px] px-5 border-b border-line">
          <Logo className="text-lg" />
          <button onClick={onClose} aria-label="Close menu" className="p-2 -mr-2"><X size={20} strokeWidth={1.4} /></button>
        </div>
        <ul className="flex-1 overflow-y-auto divide-y divide-line px-5 py-4">
          {items.map((it) => <li key={it.href}><Link href={it.href} onClick={onClose} className="block py-4 font-serif text-[22px]">{it.label}</Link></li>)}
        </ul>
      </div>
    </div>
  );
}
