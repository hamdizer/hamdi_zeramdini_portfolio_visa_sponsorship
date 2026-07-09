import type { ReactNode } from "react";

type VisaItem = {
  flag: string;
  country: string;
  status: string;
  statusType: "vs-open" | "vs-common" | "vs-strong";
};

type HeroProps = {
  eyebrowText: string;
  headline: ReactNode;
  subHeadline: string;
  description: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  visas: VisaItem[];
  profile: {
    initials: string;
    name: string;
    role: string;
    facts: string[];
  };
};

export default function Hero({
  eyebrowText,
  headline,
  subHeadline,
  description,
  ctaPrimary,
  ctaSecondary,
  visas,
  profile,
}: HeroProps) {
  return (
    <div className="hero">
      <div className="hero-left">
        <div className="hero-eyebrow">
          <div className="eyebrow-dot"></div>
          <span className="eyebrow-text">{eyebrowText}</span>
        </div>
        <h1>
          {headline}
          <span className="sub">{subHeadline}</span>
        </h1>
        <p className="hero-desc">{description}</p>
        <div className="hero-actions">
          <a href={ctaPrimary.href} className="btn-main">
            {ctaPrimary.label}
          </a>
          <a href={ctaSecondary.href} className="btn-ghost">
            {ctaSecondary.label}
          </a>
        </div>
      </div>
      <div className="hero-right">
        <div className="visa-card">
          <span className="visa-card-title">🗂 Target markets — visa sponsorship</span>
          {visas.map((visa) => (
            <div key={visa.country} className="visa-item">
              <span className="visa-flag">{visa.flag}</span>
              <span className="visa-country">{visa.country}</span>
              <span className={`visa-status ${visa.statusType}`}>{visa.status}</span>
            </div>
          ))}
        </div>
        <div className="mini-profile">
          <div className="mini-avatar">{profile.initials}</div>
          <div className="mini-name">{profile.name}</div>
          <div className="mini-role">{profile.role}</div>
          <div className="mini-facts">
            {profile.facts.map((fact) => (
              <div key={fact} className="mini-fact">
                <div className="fact-dot"></div>
                {fact}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
