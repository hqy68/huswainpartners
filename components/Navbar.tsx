"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useLang } from "@/lib/i18n";

export default function Navbar() {
  const { lang, t, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 30);
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-progress" style={{ width: `${progress}%` }} />
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label={t.nav.home}>
          <Logo size={42} />
          <span className="brand-divider" />
          <span className="brand-text">
            <strong>HU &amp; SWAIN</strong>
            <span>PARTNERS</span>
          </span>
        </a>

        <div className="nav-right">
          <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary">
            {t.nav.links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#book" className="btn btn-gold btn-sm" onClick={() => setOpen(false)}>
              {t.nav.book}
            </a>
          </nav>

          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(lang === "en" ? "zh" : "en")}
            aria-label={t.nav.switchLabel}
            lang={lang === "en" ? "zh-CN" : "en"}
          >
            {t.nav.switchTo}
          </button>

          <button
            className={`burger ${open ? "open" : ""}`}
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
