import Link from "next/link";
import { site } from "@/data/site";
import { services } from "@/data/services";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-mist">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-body">{site.tagline}</p>
        </div>

        <div>
          <p className="text-[15px] font-bold text-brand">Services</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`#service-${s.id}`} className="hover:text-brand">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[15px] font-bold text-brand">Explore</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[15px] font-bold text-brand">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink">
            <li><a href={`mailto:${site.email}`} className="break-all hover:text-brand">{site.email}</a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-brand">{site.whatsappLabel}</a></li>
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">{s.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-2 py-5 text-[12px] text-muted sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <Link href="#top" className="hover:text-brand">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
