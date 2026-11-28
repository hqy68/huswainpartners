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

const programs = [
  {
    icon: "🎤",
    title: "Roleplay Mastery",
    text: "Live mock roleplays with judge-style scoring. Learn to structure, hit every performance indicator and close with confidence.",
  },
  {
    icon: "📊",
    title: "Case & Team Decision Making",
    text: "Frameworks for analysing cases fast, dividing work with your partner and presenting a polished, unified solution.",
  },
  {
    icon: "📝",
    title: "Cluster Exam Prep",
    text: "Targeted drills on the instructional areas that matter most, with tracked progress toward a 90%+ exam score.",
  },
  {
    icon: "🏆",
    title: "ICDC Stage Readiness",
    text: "Pressure-tested practice for the international stage — timing, poise, Q&A handling and judge psychology.",
  },
];

const steps = [
  { n: "01", title: "Free consultation", text: "We learn your event, experience and goals, then map out a training plan." },
  { n: "02", title: "Diagnostic", text: "A mock exam and roleplay pinpoint exactly where your points are hiding." },
  { n: "03", title: "One-on-one coaching", text: "Weekly sessions with a coach who has competed on the international stage." },
  { n: "04", title: "Compete & win", text: "Final simulations before every round — Districts, Provincials/States and ICDC." },
];

const schools = [
  // US
  { name: "University of Michigan · Ross", logo: "/logos/umich.png" },
  { name: "Carnegie Mellon · Tepper", logo: "/logos/cmu.png" },
  { name: "UT Austin · McCombs Honors", logo: "/logos/utexas.png" },
  { name: "UNC Chapel Hill · Kenan-Flagler Honors", logo: "/logos/unc.png" },
  { name: "UCLA · Mathematics/Economics", logo: "/logos/ucla.png" },
  { name: "UC Davis · Honors", logo: "/logos/ucdavis.png" },
  { name: "UC San Diego", logo: "/logos/ucsd.png" },
  { name: "Northeastern University", logo: "/logos/northeastern.png" },
  { name: "Wellesley College", logo: "/logos/wellesley.png" },
  // Canada
  { name: "Western University · Ivey", logo: "/logos/western.png" },
  { name: "University of Waterloo", logo: "/logos/uwaterloo.png" },
  { name: "McGill University", logo: "/logos/mcgill.png" },
  { name: "University of Toronto", logo: "/logos/utoronto.png" },
  { name: "Queen's University", logo: "/logos/queensu.png" },
  { name: "McMaster University", logo: "/logos/mcmaster.png" },
  { name: "University of Ottawa", logo: "/logos/uottawa.png" },
];

const faqs = [
  {
    q: "Who are the coaches?",
    a: "Our coaches are former DECA competitors who placed at the International Career Development Conference (ICDC), including 2nd place in Personal Financial Literacy and 3rd place in Hospitality Services Team Decision Making at ICDC 2025.",
  },
  {
    q: "Which DECA events do you coach?",
    a: "We coach roleplay, team decision making and cluster exams across all major career clusters — Hospitality & Tourism, Finance, Marketing, Business Management & Administration, Entrepreneurship and more.",
  },
  {
    q: "Are sessions online or in person?",
    a: "Sessions are one-on-one and primarily online, so you can train with us from anywhere. In-person sessions may be available depending on location.",
  },
  {
    q: "When should I start training?",
    a: "The earlier the better — ideally before your district/regional competition. That said, we've helped students make major jumps in just a few weeks before Provincials/States.",
  },
  {
    q: "Are you affiliated with DECA Inc.?",
    a: "No. Hu & Swain Partners is an independent tutoring service and is not affiliated with or endorsed by DECA Inc.",
  },
];

export default function Home() {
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
                <span className="dot" /> Now booking for the 2026–2027 DECA season
              </div>
            </Reveal>

            <h1 className="hero-title">
              <span className="line"><span className="word w1">TRAIN TO</span></span>
              <span className="line">
                <span className="word w2 gold-text">WIN AT</span>{" "}
                <span className="word w3 gold-text">ICDC</span>
              </span>
            </h1>

            <div className="hero-rule" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            <Reveal delay={600}>
              <p className="hero-sub">
                One-on-one DECA training from coaches who&apos;ve been on the <strong>international stage</strong>.
              </p>
            </Reveal>

            <Reveal delay={800}>
              <div className="hero-cta">
                <a href="#book" className="btn btn-gold btn-lg">
                  Book a Free Consultation <span className="arrow">→</span>
                </a>
                <a href="#results" className="btn btn-ghost btn-lg">
                  See Our Results
                </a>
              </div>
            </Reveal>

            <Reveal delay={1000}>
              <div className="hero-mini">
                <div>
                  <b>2nd</b>
                  <span>ICDC 2025 · Personal Financial Literacy</span>
                </div>
                <div>
                  <b>3rd</b>
                  <span>ICDC 2025 · Hospitality Services TDM</span>
                </div>
                <div>
                  <b>2.2×</b>
                  <span>ICDC qualifiers at A.Y. Jackson DECA</span>
                </div>
              </div>
            </Reveal>
          </div>
          <a href="#results" className="scroll-cue" aria-label="Scroll to results">
            <span />
          </a>
        </section>

        {/* ───────────── MARQUEE ───────────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, k) => (
              <div className="ticker-group" key={k}>
                <span>ROLEPLAY</span><i>◆</i>
                <span>CASE STUDIES</span><i>◆</i>
                <span>CLUSTER EXAMS</span><i>◆</i>
                <span>TEAM DECISION MAKING</span><i>◆</i>
                <span>JUDGE Q&amp;A</span><i>◆</i>
                <span>ICDC READY</span><i>◆</i>
              </div>
            ))}
          </div>
        </div>

        {/* ───────────── RESULTS ───────────── */}
        <section id="results" className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Proven on the international stage</p>
              <h2 className="section-title">
                Our coaches <span className="gold-text">medal</span> at ICDC.
              </h2>
            </Reveal>

            <div className="podium">
              <Reveal variant="left">
                <TiltCard className="photo-card">
                  <div className="photo-wrap">
                    <Image
                      src="/images/icdc-3rd-place.jpg"
                      alt="Hu & Swain coaches receiving 3rd place at ICDC 2025"
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                      priority
                    />
                    <span className="place-badge bronze">3RD</span>
                  </div>
                  <div className="photo-caption">
                    <strong>ICDC 2025 — 3rd Place</strong>
                    <span>Hospitality Services Team Decision Making</span>
                  </div>
                </TiltCard>
              </Reveal>
              <Reveal variant="right" delay={150}>
                <TiltCard className="photo-card">
                  <div className="photo-wrap">
                    <Image
                      src="/images/icdc-2nd-place.jpg"
                      alt="Hu & Swain coach receiving 2nd place at ICDC 2025"
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                    />
                    <span className="place-badge silver">2ND</span>
                  </div>
                  <div className="photo-caption">
                    <strong>ICDC 2025 — 2nd Place</strong>
                    <span>Personal Financial Literacy</span>
                  </div>
                </TiltCard>
              </Reveal>
            </div>

            <Reveal>
              <h3 className="subhead">
                <span>Our results at A.Y. Jackson DECA (2025–2026)</span>
              </h3>
            </Reveal>

            <div className="stats">
              <Reveal delay={0}>
                <div className="stat">
                  <div className="stat-num"><CountUp to={50} suffix="%" /></div>
                  <p>ICDC qualification rate in the Hospitality cluster</p>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="stat">
                  <div className="stat-num"><CountUp to={89} suffix="%" /></div>
                  <p>average exam score</p>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="stat">
                  <div className="stat-num"><CountUp to={90} suffix="%" /></div>
                  <p>average case score</p>
                </div>
              </Reveal>
              <Reveal delay={360}>
                <div className="stat">
                  <div className="stat-num">
                    10 <span className="stat-arrow">→</span> <CountUp from={10} to={22} />
                  </div>
                  <p>ICDC qualifiers at A.Y. Jackson DECA</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────── PROGRAMS ───────────── */}
        <section id="programs" className="section section-alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">What we train</p>
              <h2 className="section-title">
                Every point counts. <span className="gold-text">We find them all.</span>
              </h2>
              <p className="section-lead">
                Personalized, one-on-one coaching built around your event, your strengths and the exact way DECA judges score.
              </p>
            </Reveal>
            <div className="programs">
              {programs.map((p, i) => (
                <Reveal key={p.title} delay={i * 110}>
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
              <p className="eyebrow">How it works</p>
              <h2 className="section-title">
                From first session to <span className="gold-text">the stage.</span>
              </h2>
            </Reveal>
            <div className="steps">
              <div className="steps-line" aria-hidden="true" />
              {steps.map((s, i) => (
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
              <p className="eyebrow">Our coaches were accepted to</p>
              <h2 className="section-title">
                Coached by students headed to <span className="gold-text">top programs.</span>
              </h2>
            </Reveal>

            <div className="highlight-cards">
              <Reveal variant="left">
                <div className="highlight">
                  <div className="highlight-logo">
                    <Image src="/logos/umich.png" alt="University of Michigan logo" width={88} height={88} />
                  </div>
                  <div>
                    <strong>University of Michigan</strong>
                    <span>Ross School of Business</span>
                  </div>
                </div>
              </Reveal>
              <Reveal variant="right" delay={120}>
                <div className="highlight">
                  <div className="highlight-logo">
                    <Image src="/logos/queensu.png" alt="Queen's University logo" width={88} height={88} />
                  </div>
                  <div>
                    <strong>Queen&apos;s University</strong>
                    <span>Health Sciences</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="schools" aria-label="Universities our coaches were accepted to">
            <div className="schools-track">
              {[...schools, ...schools].map((s, i) => (
                <span key={i} className="school-pill" aria-hidden={i >= schools.length ? true : undefined}>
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
              <p className="eyebrow">FAQ</p>
              <h2 className="section-title">Questions, answered.</h2>
            </Reveal>
            <Reveal delay={100}>
              <FAQ items={faqs} />
            </Reveal>
          </div>
        </section>

        {/* ───────────── BOOK ───────────── */}
        <section id="book" className="section book">
          <div className="container book-inner">
            <Reveal variant="left" className="book-copy">
              <p className="eyebrow">Ready to qualify for ICDC?</p>
              <h2 className="section-title">
                Your path to the <span className="gold-text">international stage</span> starts here.
              </h2>
              <p className="section-lead">
                Tell us about your event and goals. We&apos;ll match you with a coach and set up a free consultation.
              </p>
              <ul className="checks">
                <li>One-on-one sessions tailored to your event</li>
                <li>Coaches who placed at ICDC 2025</li>
                <li>Flexible online scheduling</li>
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
          <p className="disclaimer">
            Hu &amp; Swain Partners is an independent tutoring service, not affiliated with DECA Inc.
          </p>
          <p className="copy">© {new Date().getFullYear()} Hu &amp; Swain Partners. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
