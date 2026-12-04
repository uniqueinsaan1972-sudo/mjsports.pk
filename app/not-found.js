import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterFull } from "@/components/Footer";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (<><Navbar /><main className="cart-empty wrap"><div className="big" aria-hidden="true">404</div><h2>Out for a duck</h2><p>That page doesn’t exist or has moved.</p><Link href="/shop" className="btn btn-dark">Back to shop</Link></main><FooterFull /></>);
}
