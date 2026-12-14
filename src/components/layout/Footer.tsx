import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const QUICK_LINKS = [["Product", "/silhouettes"], ["Fabrics", "/fabric-intelligence"], ["Style Stories", "/style-stories"], ["About Us", "/about"]];
const SOCIAL = [["Instagram", "https://instagram.com"], ["Facebook", "https://facebook.com"]];
const POLICIES = [["Shipping & returns", "/help/shipping-returns"], ["Privacy policy", "/help/privacy"], ["Terms", "/help/terms"]];

const linkClass = "text-paper/80 hover:text-paper transition-colors";

export function Footer() {
  return (
    <footer className="bg-ink text-paper mt-24">
      <div className="container-x py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div><Logo className="text-paper text-xl" /></div>
        <div>
          <p className="eyebrow text-paper/45 mb-5">Contact</p>
          <ul className="space-y-3 text-[14px]">
            <li>Phone: <a href="tel:18000000000" className={linkClass}>1800-000-0000</a></li>
            <li>Email: <a href="mailto:care@vanaivu.example" className={linkClass}>care@vanaivu.example</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-paper/45 mb-5">Quick links</p>
          <ul className="space-y-3 text-[14px]">
            {QUICK_LINKS.map(([l, h]) => <li key={h}><Link href={h} className={linkClass}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-paper/45 mb-5">Follow us</p>
          <ul className="space-y-3 text-[14px]">
            {SOCIAL.map(([l, h]) => <li key={h}><a href={h} target="_blank" rel="noreferrer" className={linkClass}>{l}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-x py-6 flex flex-col sm:flex-row gap-4 justify-between items-center text-[12px] text-paper/50">
          <p>© {new Date().getFullYear()} VANAIVU. Prices in INR, inclusive of GST.</p>
          <ul className="flex flex-wrap justify-center gap-6">
            {POLICIES.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-paper">{l}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
