import { site } from "@/data/site";

/* Logo mark + name. The mark is the supplied SVG (public/images/brand/logo.svg). */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      {/* Plain <img>: an SVG needs no optimization and keeps its gradient crisp. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={site.logoSrc} alt="" width={34} height={34} className="h-[34px] w-[34px]" />
      <span
        className={`text-[15px] font-extrabold uppercase tracking-[0.06em] ${light ? "text-white" : "text-ink"}`}
      >
        {site.name}
      </span>
    </span>
  );
}
