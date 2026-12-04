"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { subscribeSettings } from "@/lib/firestoreSettings";
import { DEFAULTS, setRuntimeSettings } from "@/lib/siteSettings";

const Ctx = createContext(DEFAULTS);
export function SettingsProvider({ children }) {
  const [s, setS] = useState(DEFAULTS);
  useEffect(() => subscribeSettings((d) => setS(setRuntimeSettings(d))), []);
  return <Ctx.Provider value={s}>{children}</Ctx.Provider>;
}
export const useSettings = () => useContext(Ctx);
