"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import Logo from "./Logo";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-[0_1px_0_#E4E5F0,0_6px_20px_-12px_rgba(22,25,92,0.25)]" : ""
      }`}
    >
      <nav aria-label="Primary" className="container-site flex h-[68px] items-center justify-between">
        <Link href="#top" aria-label="Back to top" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[12px] font-bold uppercase tracking-[0.06em] text-ink/80 transition-colors hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
          <Link href="#contact" className="btn btn-go ml-2 !px-5 !py-2.5 !text-[12px]">
            Start a project <ChevronRight size={14} aria-hidden />
          </Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="h-[calc(100svh-68px)] border-t border-line bg-white lg:hidden">
          <div className="container-site flex flex-col py-6">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-lg font-bold text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link href="#contact" onClick={() => setOpen(false)} className="btn btn-go mt-8 self-start">
              Start a project <ChevronRight size={14} aria-hidden />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
