"use client";

import { CartProvider } from "@/components/CartContext";
import { AuthProvider } from "@/components/AuthContext";
import { FavouritesProvider } from "@/components/FavouritesContext";
import { SettingsProvider } from "@/components/SettingsContext";
import { CatalogProvider } from "@/components/CatalogContext";
import { QuickViewProvider } from "@/components/QuickView";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <SettingsProvider>
      <CatalogProvider>
        <CartProvider>
          <FavouritesProvider>
            <QuickViewProvider>{children}</QuickViewProvider>
          </FavouritesProvider>
        </CartProvider>
      </CatalogProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}
