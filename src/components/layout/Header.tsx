import { getSession } from "@/lib/auth";
import { cartCount } from "@/lib/cart";
import { HeaderClient } from "./HeaderClient";

export async function Header() {
  const [session, count] = await Promise.all([getSession(), cartCount()]);
  return <HeaderClient bagCount={count} user={session ? { name: session.name ?? "", role: session.role } : null} />;
}
