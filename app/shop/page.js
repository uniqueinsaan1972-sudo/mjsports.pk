import { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop Cricket Bats, Shoes, Gloves & Gear",
  description: "Browse the full MJ Sports catalogue — cricket bats, sports shoes, gloves, kit bags, caps and apparel from Sialkot, Pakistan.",
  alternates: { canonical: "/shop" },
};
export default function Page() { return <Suspense><ShopClient /></Suspense>; }
