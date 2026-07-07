import Reveal from "./components/Reveal";

export default function Home() {
  return (
    <>
      {/* TOPBAR */}
      <div className="topbar">
        🌍 &nbsp;Actively seeking visa-sponsored roles in Europe · UK ·|&nbsp;
        Open to relocation immediately &nbsp;|&nbsp;
        <a href="mailto:zeramdinihamdi1@gmail.com">zeramdinihamdi1@gmail.com</a>
        <br />
        <a href="mailto:hamdi.zeramdini@etudiant-fst.utm.tn">
          hamdi.zeramdini@etudiant-fst.utm.tn
        </a>
      </div>

      {/* NAV */}
      <nav>
        <a href="#" className="nav-logo">
          Hamdi <em>Zeramdini</em>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#sponsorship">Why Sponsor</a>
          </li>
          <li>
            <a href="#relocation">Relocation</a>
          </li>
          <li>
            <a href="#impact">Impact</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <a href="mailto:zeramdinihamdi1@gmail.com" className="nav-cta">
          Get in Touch
        </a>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <div className="eyebrow-dot"></div>
            <span className="eyebrow-text">
              Open to relocation · Requires visa sponsorship
            </span>
          </div>
          <h1>
            Full Stack
            <br />
            Developer
            <span className="sub">Based in Tunisia · Ready for the world</span>
          </h1>
          <p className="hero-desc">
            3+ years building production-grade web applications across
            healthcare, real estate, SaaS and training platforms. Proven
            track record of delivering measurable outcomes — not just
            shipping code. Ready to relocate and bring that impact to your
            team.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-main">
              Start the conversation →
            </a>
            <a href="#relocation" className="btn-ghost">
              Relocation readiness
            </a>
          </div>
        </div>
        <div className="hero-right">
          <div className="visa-card">
            <span className="visa-card-title">
              🗂 Target markets — visa sponsorship
            </span>
            <div className="visa-item">
              <span className="visa-flag">🇩🇪</span>
              <span className="visa-country">Germany</span>
              <span className="visa-status vs-open">EU Blue Card eligible</span>
            </div>
            <div className="visa-item">
              <span className="visa-flag">🇫🇷</span>
              <span className="visa-country">France</span>
              <span className="visa-status vs-open">
                Talent Passport eligible
              </span>
            </div>
            <div className="visa-item">
              <span className="visa-flag">🇳🇱</span>
              <span className="visa-country">Netherlands</span>
              <span className="visa-status vs-open">Highly Skilled Migrant</span>
            </div>
            <div className="visa-item">
              <span className="visa-flag">🇬🇧</span>
              <span className="visa-country">United Kingdom</span>
              <span className="visa-status vs-common">Skilled Worker Visa</span>
            </div>
          </div>
          <div className="mini-profile">
            <div className="mini-avatar">HZ</div>
            <div className="mini-name">Hamdi Zeramdini</div>
            <div className="mini-role">
              Full Stack Developer · Monastir, Tunisia
            </div>
            <div className="mini-facts">
              <div className="mini-fact">
                <div className="fact-dot"></div> M.Eng Software Engineering
                (2022)
              </div>
              <div className="mini-fact">
                <div className="fact-dot"></div> Arabic · French B2 · English
                B2
              </div>
              <div className="mini-fact">
                <div className="fact-dot"></div> React · Node.js ·
                TypeScript · MongoDB
              </div>
              <div className="mini-fact">
                <div className="fact-dot"></div> Remote-experienced (US
                client, Eggmed)
              </div>
              <div className="mini-fact">
                <div className="fact-dot"></div> Available immediately for
                relocation
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WHY SPONSOR */}
      <section id="sponsorship">
        <span className="sec-tag">The case for sponsorship</span>
        <h2 className="sec-title">Why invest in sponsoring Hamdi?</h2>
        <p className="sec-sub">
          Sponsoring a visa is a process — but the return is a senior-level
          engineer who delivers measurable outcomes from day one.
        </p>
        <Reveal className="why-grid">
          <div className="why-card">
            <span className="why-icon">📈</span>
            <div className="why-head">Proven ROI</div>
            <p className="why-body">
              Every role has produced documented, quantified results — 40%
              faster response times, 70% latency reduction, 90% on-time
              delivery. Not claims. Results.
            </p>
            <span className="why-num">8+ KPIs</span>
          </div>
          <div className="why-card">
            <span className="why-icon">🌐</span>
            <div className="why-head">Remote-ready, office-ready</div>
            <p className="why-body">
              Already collaborated with a US-based team (Eggmed, Dover)
              across time zones with zero friction. Familiar with async
              workflows, English-first communication.
            </p>
            <span className="why-num">B2 English</span>
          </div>
          <div className="why-card">
            <span className="why-icon">🎓</span>
            <div className="why-head">Post-graduate credentials</div>
            <p className="why-body">
              Master&apos;s degree in Software Engineering qualifies for
              fast-track visa routes like Germany&apos;s EU Blue Card,
              France&apos;s Talent Passport.
            </p>
            <span className="why-num">M.Eng + B.Sc</span>
          </div>
          <div className="why-card">
            <span className="why-icon">⚡</span>
            <div className="why-head">Full-stack versatility</div>
            <p className="why-body">
              Ships across the entire stack — React UIs, Node/NestJS APIs,
              MongoDB, Docker. Reduces hiring need from 2 specialists to 1
              versatile engineer.
            </p>
            <span className="why-num">15+ technologies</span>
          </div>
        </Reveal>
      </section>

      {/* RELOCATION READINESS */}
      <section id="relocation" style={{ background: "var(--bg2)" }}>
        <span className="sec-tag">Practical details</span>
        <h2 className="sec-title">Relocation readiness</h2>
        <p className="sec-sub">
          No guesswork. Here&apos;s exactly where things stand and what a
          sponsoring employer should know.
        </p>
        <Reveal className="reloc-wrap">
          <div className="reloc-left">
            <h2>
              Ready to move. <em>Fast.</em>
            </h2>
            <p>
              Tunisia is a Schengen-adjacent country with well-established
              visa pathways to Europe. Combined with my academic background
              and salary profile, this is a straightforward sponsorship case
              — not a complex one.
            </p>
            <div className="reloc-checks">
              <div className="reloc-check">
                Passport valid
              </div>
              <div className="reloc-check">
                Master&apos;s degree meets EU Blue Card qualification
                threshold
              </div>
              <div className="reloc-check">
                Salary expectations align with visa minimum thresholds
              </div>
              <div className="reloc-check">
                No dependants requiring complex co-sponsorship
              </div>
              <div className="reloc-check">
                Available for video interviews same week
              </div>
              <div className="reloc-check">
                Can start within 4–8 weeks of offer (standard visa
                processing)
              </div>
              <div className="reloc-check">
                French B2 proficiency — immediate advantage for
                France/Belgium/Switzerland
              </div>
            </div>
          </div>
          <div className="reloc-right">
            <div className="country-row">
              <span className="country-flag">🇩🇪</span>
              <div>
                <div className="country-name">Germany</div>
                <div
                  className="country-visa"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  EU Blue Card · Fachkräfteeinwanderungsgesetz
                  <br />
                  Processing: ~4–8 weeks
                </div>
              </div>
              <span className="country-readiness">READY</span>
            </div>
            <div className="country-row">
              <span className="country-flag">🇫🇷</span>
              <div>
                <div className="country-name">France</div>
                <div
                  className="country-visa"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Passeport Talent (Salarié qualifié)
                  <br />
                  French B2 — zero language barrier
                </div>
              </div>
              <span className="country-readiness">READY</span>
            </div>
            <div className="country-row">
              <span className="country-flag">🇳🇱</span>
              <div>
                <div className="country-name">Netherlands</div>
                <div
                  className="country-visa"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Highly Skilled Migrant (kennismigrant)
                  <br />
                  IND fast-track: ~2 weeks with sponsor
                </div>
              </div>
              <span className="country-readiness">READY</span>
            </div>
            <div className="country-row">
              <span className="country-flag">🇬🇧</span>
              <div>
                <div className="country-name">United Kingdom</div>
                <div
                  className="country-visa"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Skilled Worker Visa · SOC code match
                  <br />
                  Processing: 3–8 weeks
                </div>
              </div>
              <span className="country-readiness">IDEAL</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* IMPACT */}
      <section id="impact">
        <span className="sec-tag">Business outcomes</span>
        <h2 className="sec-title">Impact by the numbers</h2>
        <p className="sec-sub">
          Sponsoring an engineer who ships beautiful code is one thing.
          Sponsoring one who moves the metrics is another.
        </p>
        <Reveal className="impact-row">
          <div className="imp-card">
            <span className="imp-num">40%</span>
            <span className="imp-label">
              Support response time reduction via chatbot revamp
            </span>
          </div>
          <div className="imp-card">
            <span className="imp-num">70%</span>
            <span className="imp-label">
              Latency cut in real-time sessions via WebSockets
            </span>
          </div>
          <div className="imp-card">
            <span className="imp-num">60%</span>
            <span className="imp-label">
              Fewer UI issues through optimization &amp; testing
            </span>
          </div>
          <div className="imp-card">
            <span className="imp-num">50%</span>
            <span className="imp-label">
              Less admin workload through CRUD automation
            </span>
          </div>
          <div className="imp-card">
            <span className="imp-num">45%</span>
            <span className="imp-label">
              Fewer booking errors in calendar workflows
            </span>
          </div>
          <div className="imp-card">
            <span className="imp-num">90%</span>
            <span className="imp-label">
              On-time milestone delivery, cross-functional teams
            </span>
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <span className="sec-tag">Work history</span>
        <h2 className="sec-title">Career timeline</h2>
        <p className="sec-sub">
          3+ years across 5 companies, 3 industries, and clients across 3
          continents.
        </p>
        <div className="timeline">
          <Reveal className="tl-item">
            <div className="tl-date">
              <strong>Jul 2025 – Jan 2026</strong>
              Creo · Full Stack
            </div>
            <div className="tl-line"></div>
            <div className="tl-content">
              <div className="tl-company">Creo</div>
              <div className="tl-role">Full Stack Developer</div>
              <div className="tl-loc">📍 Sousse, Tunisia</div>
              <ul className="tl-list">
                <li>
                  Complaints module cut issue resolution time by{" "}
                  <b>35%</b>, tracking efficiency up <b>40%</b>.
                </li>
                <li>
                  Analytics dashboards accelerated operational decisions by{" "}
                  <b>30%</b>.
                </li>
                <li>
                  WebSocket real-time quiz features — latency down{" "}
                  <b>70%</b>.
                </li>
                <li>Healthcare CRUD modules cut admin workload by <b>50%</b>.</li>
                <li>
                  Dark/light theme + profile features boosted engagement by{" "}
                  <b>20%</b>.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="tl-item">
            <div className="tl-date">
              <strong>Oct 2024 – May 2025</strong>
              Eggmed · Full Stack
            </div>
            <div className="tl-line"></div>
            <div className="tl-content">
              <div className="tl-company">Eggmed</div>
              <div className="tl-role">Full Stack JS Developer</div>
              <div className="tl-loc">
                📍 Dover, United States{" "}
                <em
                  style={{
                    color: "var(--accent)",
                    fontStyle: "normal",
                    fontSize: "0.7rem",
                    marginLeft: "0.4rem",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  (remote)
                </em>
              </div>
              <ul className="tl-list">
                <li>
                  Chatbot + API revamp: support response time down{" "}
                  <b>40%</b>, user satisfaction up <b>30%</b>.
                </li>
                <li>
                  Billing config interface: setup time down <b>30%</b>,
                  errors down <b>25%</b>.
                </li>
                <li>
                  Booking system: accuracy up <b>35%</b>, calendar errors
                  down <b>45%</b>.
                </li>
                <li>
                  Cypress test coverage extended — manual QA effort down{" "}
                  <b>40%</b>.
                </li>
                <li>
                  Real-time diagnosis editing — sync delays down <b>50%</b>.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="tl-item">
            <div className="tl-date">
              <strong>May 2024 – Oct 2024</strong>
              Areen Cubs · Frontend
            </div>
            <div className="tl-line"></div>
            <div className="tl-content">
              <div className="tl-company">Areen Cubs</div>
              <div className="tl-role">Freelance Frontend Developer</div>
              <div className="tl-loc">📍 Ksibet el Mediouni, Tunisia</div>
              <ul className="tl-list">
                <li>
                  Built large-scale training platform with React, Redux,
                  Bootstrap, AWS SDK.
                </li>
                <li>
                  User engagement up <b>25%</b>; system speed up <b>20%</b>{" "}
                  through performance tuning.
                </li>
                <li>
                  <b>90%</b> on-time milestone delivery in cross-functional
                  collaboration.
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="tl-item">
            <div className="tl-date">
              <strong>Jan 2024 – May 2024</strong>
              Artiweb · Frontend
            </div>
            <div className="tl-line"></div>
            <div className="tl-content">
              <div className="tl-company">Artiweb</div>
              <div className="tl-role">Freelance Frontend Developer</div>
              <div className="tl-loc">📍 Monastir, Tunisia</div>
              <ul className="tl-list">
                <li>
                  React + TypeScript browser app: engagement up <b>20%</b>.
                </li>
                <li>
                  Crash frequency down <b>30%</b> via debugging &amp;
                  refinement.
                </li>
                <li>
                  Shipyard management platform rebuild (React, Redux,
                  TypeScript, Bootstrap).
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="tl-item">
            <div className="tl-date">
              <strong>Nov 2022 – May 2023</strong>
              Sastec Group · Frontend
            </div>
            <div className="tl-line"></div>
            <div className="tl-content">
              <div className="tl-company">Sastec Group</div>
              <div className="tl-role">Frontend Developer</div>
              <div className="tl-loc">📍 Sousse, Tunisia</div>
              <ul className="tl-list">
                <li>
                  Bug resolution turnaround: from <b>2 days → 6 hours</b>.
                </li>
                <li>
                  User management module: admin productivity up <b>40%</b>.
                </li>
                <li>
                  Reusable React Bit components — code reuse up <b>25%</b>.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ background: "var(--bg2)" }}>
        <span className="sec-tag">Technical capabilities</span>
        <h2 className="sec-title">Skills &amp; Stack</h2>
        <p className="sec-sub">
          Core expertise highlighted — full versatility across the modern
          web stack.
        </p>
        <Reveal className="skills-2col">
          <div>
            <div className="skill-group">
              <span className="skill-group-label">Frontend</span>
              <div className="pill-row">
                <span className="pill core">React</span>
                <span className="pill core">TypeScript</span>
                <span className="pill core">Next.js</span>
                <span className="pill core">Redux</span>
                <span className="pill">Vue.js</span>
                <span className="pill">JavaScript</span>
                <span className="pill">Tailwind CSS</span>
                <span className="pill">Material-UI</span>
              </div>
            </div>
            <div className="skill-group">
              <span className="skill-group-label">Testing &amp; Quality</span>
              <div className="pill-row">
                <span className="pill core">Cypress</span>
                <span className="pill">Automated Testing</span>
                <span className="pill">Cross-browser QA</span>
                <span className="pill">Manual Testing</span>
              </div>
            </div>
          </div>
          <div>
            <div className="skill-group">
              <span className="skill-group-label">Backend &amp; APIs</span>
              <div className="pill-row">
                <span className="pill core">Node.js</span>
                <span className="pill core">Express.js</span>
                <span className="pill">NestJS</span>
                <span className="pill">GraphQL</span>
                <span className="pill">REST API</span>
                <span className="pill">Java</span>
              </div>
            </div>
            <div className="skill-group">
              <span className="skill-group-label">Data &amp; DevOps</span>
              <div className="pill-row">
                <span className="pill core">MongoDB</span>
                <span className="pill">MySQL</span>
                <span className="pill">Docker</span>
                <span className="pill">Git</span>
                <span className="pill">AWS SDK</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div style={{ marginTop: "3rem" }}>
          <span className="sec-tag">Education</span>
          <Reveal className="edu-row" style={{ marginTop: "0.75rem" }}>
            <div className="edu-card">
              <span className="edu-year">2020 – 2022</span>
              <div className="edu-deg">M.Eng — Software Engineering</div>
              <div className="edu-school">Faculty of Sciences of Tunis</div>
            </div>
            <div className="edu-card">
              <span className="edu-year">2019 – 2020</span>
              <div className="edu-deg">M.Sc — Computer Science</div>
              <div className="edu-school">
                National School of Computer Science
              </div>
            </div>
            <div className="edu-card">
              <span className="edu-year">2015 – 2019</span>
              <div className="edu-deg">B.Sc — Computer Science</div>
              <div className="edu-school">
                Higher Institute of Informatics and Mathematics of Monastir
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-grid">
          <div className="contact-left">
            <span className="sec-tag">Let&apos;s make it happen</span>
            <h2>Ready to talk sponsorship?</h2>
            <p>
              I know visa conversations can feel complex from a hiring
              manager&apos;s side. I&apos;m happy to walk through timelines,
              paperwork, and what your HR team should expect — before any
              commitment is made.
            </p>
            <p>A quick call is enough to know if this is a fit. I respond within 24 hours.</p>
            <div className="contact-links">
              <a href="mailto:zeramdinihamdi1@gmail.com" className="c-link">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                zeramdinihamdi1@gmail.com
                <br />
                hamdi.zeramdini@etudiant-fst.utm.tn
              </a>

              <a href="tel:+21696031319" className="c-link">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +216 96 031 319
              </a>
              <a
                href="https://linkedin.com/in/hamdi-zeramdini-385a84200"
                target="_blank"
                rel="noreferrer"
                className="c-link"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                https://linkedin.com/in/hamdi-zeramdini-385a84200/
              </a>
              <a
                href="https://github.com/hamdizer"
                target="_blank"
                rel="noreferrer"
                className="c-link"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                https://github.com/hamdizer
              </a>
              <a
                href="https://www.hackerrank.com/profile/zeramdinihamdi1"
                target="_blank"
                rel="noreferrer"
                className="c-link"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm4.65 17.5h-2.3v-4.05h-4.7v4.05h-2.3V6.5h2.3v4.05h4.7V6.5h2.3V17.5z" />
                </svg>
                https://www.hackerrank.com/profile/zeramdinihamdi1
              </a>
              <a
                href="https://www.xing.com/profile/Hamdi_Zeramdini085231"
                target="_blank"
                rel="noreferrer"
                className="c-link"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                  <path d="M 7 5 L 4.5 10 L 8.5 17 H 12 L 8 10 L 10.5 5 H 7 Z  M 14 1 L 6.5 14 L 11 23 H 14.5 L 10 14 L 18 1 H 14 Z" />
                </svg>
                https://www.xing.com/profile/Hamdi_Zeramdini085231
              </a>
            </div>
          </div>
          <Reveal className="contact-right">
            <div className="cr-title">At a glance — for HR teams</div>
            <div className="cr-fact">
              <div className="cr-item">
                <span className="cr-key">Nationality</span>
                <span className="cr-val">Tunisian 🇹🇳</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Current location</span>
                <span className="cr-val">Sayada, Monastir, Tunisia</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Visa status</span>
                <span className="cr-val green">Requires sponsorship</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Notice period</span>
                <span className="cr-val green">Immediately available</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Relocation timeline</span>
                <span className="cr-val">4–8 weeks post-offer</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">English</span>
                <span className="cr-val">B2 (EF SET certified)</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">French</span>
                <span className="cr-val">B2 (TCF TP certified)</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Education</span>
                <span className="cr-val">M.Eng Software Eng.</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Remote experience</span>
                <span className="cr-val green">Yes — US client (2024–25)</span>
              </div>
              <div className="cr-item">
                <span className="cr-key">Preferred work type</span>
                <span className="cr-val">Full-time, on-site or hybrid</span>
              </div>
            </div>
            <p className="cr-note">
              Detailed documents (diplomas, language certs, CV in EU format,
              reference contacts) available upon request.
            </p>
          </Reveal>
        </div>
      </section>

      <footer>
        HAMDI ZERAMDINI · FULL STACK DEVELOPER · MONASTIR, TUNISIA 🇹🇳 · OPEN
        TO RELOCATION · © 2026
      </footer>
    </>
  );
}
