import Link from "next/link";

export function CrownShape({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" fill="currentColor">
      <path d="M3 8.5L6.5 11L11 4L13 4L17.5 11L21 8.5L19 17.5H5L3 8.5Z" />
      <circle cx="3" cy="7" r="1.4" /><circle cx="12" cy="3" r="1.4" /><circle cx="21" cy="7" r="1.4" />
      <rect x="5" y="19" width="14" height="1.6" rx=".8" />
    </svg>
  );
}

export function Crown({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 8.5L6.5 11L11 4L13 4L17.5 11L21 8.5L19 17.5H5L3 8.5Z" fill="#D8B25A" />
      <circle cx="3" cy="7" r="1.4" fill="#D8B25A" /><circle cx="12" cy="3" r="1.4" fill="#D8B25A" /><circle cx="21" cy="7" r="1.4" fill="#D8B25A" />
      <rect x="5" y="19" width="14" height="1.6" rx=".8" fill="#D8B25A" />
    </svg>
  );
}

export default function BrandMark() {
  return (
    <Link href="/" className="brand" aria-label="MJ Sports home">
      <Crown />
      <b>MJ <i>Sports</i></b>
    </Link>
  );
}
