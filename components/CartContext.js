"use client";

import { createContext, useContext, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { useSettings } from "@/components/SettingsContext";
import { getCoupon } from "@/lib/firestoreCoupons";

const CartContext = createContext(null);


export function CartProvider({ children }) {
  const { deliveryFee: homeFee, freeShippingMin } = useSettings();
  const [items, setItems] = useState([]);
  const [toast, setToast] = useState(null);
  const [coupon, setCoupon] = useState(null);
  const [deliveryMethod, setDeliveryMethod] = useState("pickup"); // "pickup" | "home"
  const timerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ message, id: Date.now() });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 5000);
  }, []);

  const addItem = useCallback((product, qty = 1, variants = {}) => {
    setItems((prev) => {
      const variantKey = Object.entries(variants || {})
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([k, v]) => `${k}:${v}`)
        .join("|");
      const key = `${product.slug}-${variantKey || "default"}`;
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        {
          key,
          slug: product.slug,
          name: product.name,
          price: product.price,
          variants: variants || {},
          qty,
          grad: product.grad,
          thumbnail: product.thumbnail,
        },
      ];
    });
    showToast(`${product.name} added to cart`);
  }, [showToast]);

  const removeItem = (key) => setItems((prev) => prev.filter((i) => i.key !== key));
  const updateQty = (key, qty) => setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)));
  const clearCart = () => { 
    setItems([]); 
    setCoupon(null); 
    setDeliveryMethod("pickup");
  };

  // Coupons come from Firestore (managed in /admin → Coupons)
  const applyCoupon = async (code) => {
    try {
      const c = await getCoupon(code);
      const ok = c && c.active !== false && (c.limit == null || (c.usedCount || 0) < c.limit);
      if (!ok) { setCoupon(null); return false; }
      setCoupon({ code: c.code, type: c.discountType, value: Number(c.discountValue) });
      return true;
    } catch { setCoupon(null); return false; }
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = !coupon ? 0 : coupon.type === "fixed" ? Math.min(coupon.value, subtotal) : Math.round((subtotal * coupon.value) / 100);
  const freeHome = freeShippingMin > 0 && subtotal - discount >= freeShippingMin;
  const deliveryFee = deliveryMethod === "home" && !freeHome ? homeFee : 0;
  const total = subtotal - discount + deliveryFee;
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ 
        items, 
        addItem, 
        removeItem, 
        updateQty, 
        clearCart, 
        applyCoupon, 
        coupon, 
        subtotal, 
        discount, 
        deliveryFee,
        homeFee,
        freeShippingMin,
        freeHome,
        deliveryMethod,
        setDeliveryMethod,
        total, 
        count 
      }}
    >
      {children}
      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast && (
          <>
            <span>{toast.message}</span>
            <Link href="/cart" onClick={() => setToast(null)}>View Cart</Link>
          </>
        )}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}