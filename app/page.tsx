"use client";

import { Fragment } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import ParticleField from "@/components/ParticleField";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import TiltCard from "@/components/TiltCard";
import CursorGlow from "@/components/CursorGlow";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import Logo from "@/components/Logo";
import { useLang } from "@/lib/i18n";

// All text lives in lib/translations.ts (English + Chinese).
export default function Home() {
  const { t } = useLang();
  const { hero, results, programs, process, coaches, faq, book, footer } = t;

  return (
    <>
      <CursorGlow />
      <Navbar />

      <main id="top">
        {/* ───────────── HERO ───────────── */}
        <section className="hero">
          <ParticleField />
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-inner">
            <Reveal variant="zoom">
              <div className="hero-badge">
                <span className="dot" /> {hero.badge}
              </div>
            </Reveal>

            <h1 className="hero-title">
              <span className="line"><span className="word w1">{hero.title1}</span></span>
              <span className="line">
                <span className="word w2 gold-text">{hero.title2}</span>{" "}
                <span className="word w3 gold-text">{hero.title3}</span>
              </span>
            </h1>

            <div className="hero-rule" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            <Reveal delay={600}>
              <p className="hero-sub">
                {hero.subBefore}
                <strong>{hero.subStrong}</strong>
                {hero.subAfter}
              </p>
            </Reveal>

            <Reveal delay={800}>
              <div className="hero-cta">
                <a href="#book" className="btn btn-gold btn-lg">
                  {hero.cta} <span className="arrow">→</span>
                </a>
                <a href="#results" className="btn btn-ghost btn-lg">
                  {hero.results}
                </a>
              </div>
            </Reveal>

            <Reveal delay={1000}>
              <div className="hero-mini">
                {hero.mini.map((m) => (
                  <div key={m.text}>
                    <b>{m.b}</b>
                    <span>{m.text}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <a href="#results" className="scroll-cue" aria-label={hero.scroll}>
            <span />
          </a>
        </section>

        {/* ───────────── MARQUEE ───────────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, k) => (
              <div className="ticker-group" key={k}>
                {t.ticker.map((word) => (
                  <Fragment key={word}>
                    <span>{word}</span><i>◆</i>
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ───────────── RESULTS ───────────── */}
        <section id="results" className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">{results.eyebrow}</p>
              <h2 className="section-title">
                {results.titleBefore}
                <span className="gold-text">{results.titleGold}</span>
                {results.titleAfter}
              </h2>
            </Reveal>

            <div className="podium">
              <Reveal variant="left">
                <TiltCard className="photo-card">
                  <div className="photo-wrap">
                    <Image
                      src="/images/icdc-3rd-place.jpg"
                      alt={results.third.alt}
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                      priority
                    />
                    <span className="place-badge bronze">{results.third.badge}</span>
                  </div>
                  <div className="photo-caption">
                    <strong>{results.third.title}</strong>
                    <span>{results.third.event}</span>
                  </div>
                </TiltCard>
              </Reveal>
              <Reveal variant="right" delay={150}>
                <TiltCard className="photo-card">
                  <div className="photo-wrap">
                    <Image
                      src="/images/icdc-2nd-place.jpg"
                      alt={results.second.alt}
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                    />
                    <span className="place-badge silver">{results.second.badge}</span>
                  </div>
                  <div className="photo-caption">
                    <strong>{results.second.title}</strong>
                    <span>{results.second.event}</span>
                  </div>
                </TiltCard>
              </Reveal>
            </div>

            <Reveal>
              <h3 className="subhead">
                <span>{results.subhead}</span>
              </h3>
            </Reveal>

            <div className="stats">
              <Reveal delay={0}>
                <div className="stat">
                  <div className="stat-num"><CountUp to={50} suffix="%" /></div>
                  <p>{results.stats[0]}</p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="stat">
                  <div className="stat-num"><CountUp to={89} suffix="%" /></div>
                  <p>{results.stats[1]}</p>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="stat">
                  <div className="stat-num"><CountUp to={90} suffix="%" /></div>
                  <p>{results.stats[2]}</p>
                </div>
              </Reveal>
              <Reveal delay={360}>
                <div className="stat">
                  <div className="stat-num">
                    10 <span className="stat-arrow">→</span> <CountUp from={10} to={22} />
                  </div>
                  <p>{results.stats[3]}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────── PROGRAMS ───────────── */}
        <section id="programs" className="section section-alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">{programs.eyebrow}</p>
              <h2 className="section-title">
                {programs.titleBefore}
                <span className="gold-text">{programs.titleGold}</span>
              </h2>
              <p className="section-lead">{programs.lead}</p>
            </Reveal>
            <div className="programs">
              {programs.items.map((p, i) => (
                <Reveal key={p.icon} delay={i * 110}>
                  <TiltCard className="program-card" max={8}>
                    <div className="program-icon">{p.icon}</div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── PROCESS ───────────── */}
        <section id="process" className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">{process.eyebrow}</p>
              <h2 className="section-title">
                {process.titleBefore}
                <span className="gold-text">{process.titleGold}</span>
              </h2>
            </Reveal>
            <div className="steps">
              <div className="steps-line" aria-hidden="true" />
              {process.steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 140} className="step">
                  <div className="step-num"><span>{s.n}</span></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── COACHES ───────────── */}
        <section id="coaches" className="section section-alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">{coaches.eyebrow}</p>
              <h2 className="section-title">
                {coaches.titleBefore}
                <span className="gold-text">{coaches.titleGold}</span>
              </h2>
            </Reveal>

            <div className="highlight-cards">
              {coaches.highlights.map((h, i) => (
                <Reveal key={h.logo} variant={i === 0 ? "left" : "right"} delay={i * 120}>
                  <div className="highlight">
                    <div className="highlight-logo">
                      <Image src={h.logo} alt={`${h.name} ${coaches.logoAlt}`} width={88} height={88} />
                    </div>
                    <div>
                      <strong>{h.name}</strong>
                      <span>{h.program}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="schools" aria-label={coaches.schoolsLabel}>
            <div className="schools-track">
              {[...coaches.schools, ...coaches.schools].map((s, i) => (
                <span key={i} className="school-pill" aria-hidden={i >= coaches.schools.length ? true : undefined}>
                  <span className="school-logo">
                    <Image src={s.logo} alt="" width={36} height={36} />
                  </span>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section id="faq" className="section">
          <div className="container narrow">
            <Reveal>
              <p className="eyebrow">{faq.eyebrow}</p>
              <h2 className="section-title">{faq.title}</h2>
            </Reveal>
            <Reveal delay={100}>
              <FAQ items={faq.items} />
            </Reveal>
          </div>
        </section>

        {/* ───────────── BOOK ───────────── */}
        <section id="book" className="section book">
          <div className="container book-inner">
            <Reveal variant="left" className="book-copy">
              <p className="eyebrow">{book.eyebrow}</p>
              <h2 className="section-title">
                {book.titleBefore}
                <span className="gold-text">{book.titleGold}</span>
                {book.titleAfter}
              </h2>
              <p className="section-lead">{book.lead}</p>
              <ul className="checks">
                {book.checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal variant="right" delay={150} className="book-form">
              <div className="form-card">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#top" className="brand">
            <Logo size={36} />
            <span className="brand-divider" />
            <span className="brand-text">
              <strong>HU &amp; SWAIN</strong>
              <span>PARTNERS</span>
            </span>
          </a>
          <p className="disclaimer">{footer.disclaimer}</p>
          <p className="copy">© {new Date().getFullYear()} Hu &amp; Swain Partners. {footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
