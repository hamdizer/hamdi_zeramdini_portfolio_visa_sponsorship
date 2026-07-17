import Reveal from "./components/Reveal";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import WhySponsor from "@/components/WhySponsor";
import Relocation from "@/components/Relocation";
import Impact from "@/components/Impact";
import Timeline from "@/components/Timeline";
import SkillsGrid from "@/components/SkillsGrid";
import Languages from "@/components/Languages";
import Education from "@/components/Education";
import ContactSection from "@/components/ContactSection";
import ProjectsSection from "@/components/ProjectsSection";
import { personalInfo, skills, languages, experience, education, projects } from "@/data/data";

const navLinks = [
  { label: "Why Sponsor", href: "#sponsorship" },
  { label: "Relocation", href: "#relocation" },
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Languages", href: "#languages" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const visaMarkets: Array<{
  flag: string;
  country: string;
  status: string;
  statusType: "vs-open" | "vs-common" | "vs-strong";
}> = [
  { flag: "🇩🇪", country: "Germany", status: "EU Blue Card eligible", statusType: "vs-open" },
  { flag: "🇫🇷", country: "France", status: "Talent Passport eligible", statusType: "vs-open" },
  { flag: "🇳🇱", country: "Netherlands", status: "Highly Skilled Migrant", statusType: "vs-open" },
  { flag: "🇬🇧", country: "United Kingdom", status: "Skilled Worker Visa", statusType: "vs-common" },
];

const profile = {
  initials: "HZ",
  name: personalInfo.name,
  role: `${personalInfo.role} · ${personalInfo.location}`,
  facts: [
    "M.Eng Software Engineering (2022)",
    "Arabic · French B2 · English B2",
    "React · Node.js · TypeScript · MongoDB",
    "Remote-experienced (US client, Eggmed)",
    "Available immediately for relocation",
  ],
};

const whyCards = [
  {
    icon: "📈",
    title: "Proven ROI",
    description:
      "Every role has produced documented, quantified results — 40% faster response times, 70% latency reduction, 90% on-time delivery.",
    value: "8+ KPIs",
  },
  {
    icon: "🌐",
    title: "Remote-ready, office-ready",
    description:
      "Already collaborated with a US-based team across time zones with zero friction. Familiar with async workflows and English-first communication.",
    value: "B2 English",
  },
  {
    icon: "🎓",
    title: "Post-graduate credentials",
    description:
      "Master's degree in Software Engineering qualifies for fast-track visa routes like Germany's EU Blue Card and France's Talent Passport.",
    value: "M.Eng + B.Sc",
  },
  {
    icon: "⚡",
    title: "Full-stack versatility",
    description:
      "Ships across the entire stack — React UIs, Node/NestJS APIs, MongoDB, Docker. Reduces hiring need from 2 specialists to 1 versatile engineer.",
    value: "15+ technologies",
  },
];

const relocationFacts = [
  "Passport valid",
  "Master's degree meets EU Blue Card qualification threshold",
  "Salary expectations align with visa minimum thresholds",
  "No dependants requiring complex co-sponsorship",
  "Available for video interviews same week",
  "Can start within 4–8 weeks of offer (standard visa processing)",
  "French B2 proficiency — immediate advantage for France/Belgium/Switzerland",
];

const relocationCountries = [
  {
    flag: "🇩🇪",
    country: "Germany",
    description: "EU Blue Card · Fachkräfteeinwanderungsgesetz\nProcessing: ~4–8 weeks",
    statusLabel: "READY",
  },
  {
    flag: "🇫🇷",
    country: "France",
    description: "Passeport Talent (Salarié qualifié)\nFrench B2 — zero language barrier",
    statusLabel: "READY",
  },
  {
    flag: "🇳🇱",
    country: "Netherlands",
    description: "Highly Skilled Migrant (kennismigrant)\nIND fast-track: ~2 weeks with sponsor",
    statusLabel: "READY",
  },
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    description: "Skilled Worker Visa · SOC code match\nProcessing: 3–8 weeks",
    statusLabel: "IDEAL",
  },
];

const impactCards = [
  { value: "40%", label: "Support response time reduction via chatbot revamp" },
  { value: "70%", label: "Latency cut in real-time sessions via WebSockets" },
  { value: "60%", label: "Fewer UI issues through optimization & testing" },
  { value: "50%", label: "Less admin workload through CRUD automation" },
  { value: "45%", label: "Fewer booking errors in calendar workflows" },
  { value: "90%", label: "On-time milestone delivery, cross-functional teams" },
];

const contactLinks = [
  {
    href: `mailto:${personalInfo.email}`,
    label: personalInfo.email,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
    label: personalInfo.phone,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    href: personalInfo.linkedin,
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    href: personalInfo.github,
    label: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    href: "https://www.xing.com/profile/Hamdi_Zeramdini085231",
    label: "Xing",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="none" fillRule="evenodd">
          <path d="M7.2 3.6 4.6 7.2l6.6 9.6 2.6-3.6z" fill="#00A69C" />
          <path d="M16.8 3.6 13.8 10.8l6.6 9.6 2.4-3.6z" fill="#C6E34A" />
        </g>
      </svg>
    ),
  },
  {
    href: "https://www.hackerrank.com/profile/zeramdinihamdi1",
    label: "HackerRank",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#0EA45A" />
        <g fill="#fff">
          <rect x="7" y="6" width="2.2" height="12" rx="0.6" />
          <rect x="11" y="6" width="2.2" height="12" rx="0.6" />
          <rect x="7" y="11" width="6.2" height="2.2" rx="0.6" />
        </g>
      </svg>
    ),
  },
];

const contactFacts = [
  { key: "Nationality", value: "Tunisian 🇹🇳" },
  { key: "Current location", value: "Sayada, Monastir, Tunisia" },
  { key: "Visa status", value: "Requires sponsorship", highlight: true },
  { key: "Notice period", value: "Immediately available", highlight: true },
  { key: "Relocation timeline", value: "4–8 weeks post-offer" },
  { key: "English", value: "B2 (EF SET certified)" },
  { key: "French", value: "B2 (TCF TP certified)" },
  { key: "Education", value: "M.Eng Software Eng." },
  { key: "Remote experience", value: "Yes — US client (2024–25)", highlight: true },
  { key: "Preferred work type", value: "Full-time, on-site or hybrid" },
];

export default function Home() {
  return (
    <>
      <Topbar
        email={personalInfo.email}
        secondaryEmail="hamdi.zeramdini@etudiant-fst.utm.tn"
        message="🌍 Actively seeking visa-sponsored roles in Europe · UK ·| Open to relocation immediately ·"
      />
      <Navbar ctaHref={`mailto:${personalInfo.email}`} ctaLabel="Get in Touch" links={navLinks} />
      <Hero
        eyebrowText="Open to relocation · Requires visa sponsorship"
        headline={
          <>
            Full Stack
            <br />
            Developer
          </>
        }
        subHeadline="Based in Tunisia · Ready for the world"
        description={personalInfo.tagline}
        ctaPrimary={{ label: "Start the conversation →", href: "#contact" }}
        ctaSecondary={{ label: "Relocation readiness", href: "#relocation" }}
        visas={visaMarkets}
        profile={profile}
      />

      <Section
        id="sponsorship"
        tag="The case for sponsorship"
        title="Why invest in sponsoring Hamdi?"
        subtitle="Sponsoring a visa is a process — but the return is a mid-level engineer who delivers measurable outcomes from day one."
      >
        <Reveal className="why-grid">
          <WhySponsor cards={whyCards} />
        </Reveal>
      </Section>

      <Section
        id="relocation"
        tag="Practical details"
        title="Relocation readiness"
        subtitle="No guesswork. Here's exactly where things stand and what a sponsoring employer should know."
        bg="var(--bg2)"
      >
          <Relocation intro={{
            heading: (
              <>
                Ready to move. <em>Fast.</em>
              </>
            ),
            body:
              "Tunisia is a Schengen-adjacent country with well-established visa pathways to Europe. Combined with my academic background and salary profile, this is a straightforward sponsorship case — not a complex one.",
            facts: relocationFacts,
          }} countries={relocationCountries} />
      </Section>

      <Section
        id="impact"
        tag="Business outcomes"
        title="Impact by the numbers"
        subtitle="Sponsoring an engineer who ships beautiful code is one thing. Sponsoring one who moves the metrics is another."
      >
        <Reveal className="impact-row">
          <Impact cards={impactCards} />
        </Reveal>
      </Section>

      <Section
        id="experience"
        tag="Work history"
        title="Career timeline"
        subtitle="3+ years across 5 companies, 3 industries, and clients across 3 continents."
      >
        <Timeline items={experience} />
      </Section>

      <Section
        id="projects"
        tag="Shipped products"
        title="Featured projects"
        subtitle="Live applications I've built, shipped, and deployed."
        bg="var(--bg2)"
      >
        <Reveal>
          <ProjectsSection projects={projects} />
        </Reveal>
      </Section>

      <Section
        id="skills"
        tag="Technical capabilities"
        title="Skills & Stack"
        subtitle="Core expertise highlighted — full versatility across the modern web stack."
        bg="var(--bg2)"
      >
        <Reveal className="skills-2col">
          <SkillsGrid groups={skills} />
        </Reveal>
      </Section>

      <Section
        id="languages"
        tag="Communication strength"
        title="Languages"
        subtitle="Fluent communication across English, French, and Arabic."
      >
        <Reveal className="language-grid">
          <Languages languages={languages} />
        </Reveal>
      </Section>

      <Section
        id="education"
        tag="Academic background"
        title="Formal education"
        subtitle="Degrees that support visa eligibility and technical leadership."
      >
        <Education items={education} />
      </Section>

      <Section
        id="contact"
        tag="Let&apos;s make it happen"
        title="Ready to talk sponsorship?"
        subtitle="I know visa conversations can feel complex from a hiring manager's side. I&apos;m happy to walk through timelines, paperwork, and what your HR team should expect — before any commitment is made."
      >
        <ContactSection description="A quick call is enough to know if this is a fit. I respond within 24 hours." links={contactLinks} facts={contactFacts} />
      </Section>
      <footer>
        HAMDI ZERAMDINI · FULL STACK DEVELOPER · MONASTIR, TUNISIA 🇹🇳 · OPEN
        TO RELOCATION · © 2026
      </footer>
    </>
  );
}
