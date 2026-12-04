"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { subscribeProducts } from "@/lib/firestoreProducts";
import { subscribeCategories } from "@/lib/firestoreCategories";
import { buildCategories } from "@/lib/catalog";

const Ctx = createContext({ products: [], loading: true, categories: [] });

/** One shared realtime subscription for the whole app (was one per component). */
export function CatalogProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [custom, setCustom] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => subscribeProducts((p) => { setProducts(p); setLoading(false); }), []);
  useEffect(() => subscribeCategories(setCustom), []);
  const categories = useMemo(() => buildCategories(custom), [custom]);
  const value = useMemo(() => ({ products, loading, categories }), [products, loading, categories]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useCatalog = () => useContext(Ctx);
