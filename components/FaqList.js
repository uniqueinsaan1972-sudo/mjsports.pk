"use client";
import Accordion from "@/components/Accordion";
import { useSettings } from "@/components/SettingsContext";
import { fmt } from "@/lib/catalog";
export default function FaqList({ items, variant = "" }) {
  const { deliveryFee } = useSettings();
  return <Accordion variant={variant} items={items.map((i) => ({ ...i, a: i.a.replaceAll("{fee}", fmt(deliveryFee)) }))} />;
}
