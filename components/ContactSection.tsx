import type { ReactNode } from "react";

type ContactLink = {
  href: string;
  label: string;
  icon: ReactNode;
};

type ContactFact = {
  key: string;
  value: string;
  highlight?: boolean;
};

type ContactSectionProps = {
  description: string;
  links: ContactLink[];
  facts: ContactFact[];
};

export default function ContactSection({ description, links, facts }: ContactSectionProps) {
  return (
    <div className="contact-grid">
      <div className="contact-left">
        <p>{description}</p>
        <div className="contact-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="c-link"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="contact-right">
        <div className="cr-title">At a glance — for HR teams</div>
        <div className="cr-fact">
          {facts.map((fact) => (
            <div key={fact.key} className="cr-item">
              <span className="cr-key">{fact.key}</span>
              <span className={`cr-val ${fact.highlight ? "green" : ""}`}>{fact.value}</span>
            </div>
          ))}
        </div>
        <p className="cr-note">
          Detailed documents (diplomas, language certs, CV in EU format, reference contacts) available upon request.
        </p>
      </div>
    </div>
  );
}
