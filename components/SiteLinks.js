"use client";
import { useSettings } from "@/components/SettingsContext";
/** Live links usable from server pages. */
export const MapsLink = ({ children, ...p }) => { const s = useSettings(); return <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>; };
