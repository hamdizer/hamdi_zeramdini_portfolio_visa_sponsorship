import type { ReactNode } from "react";

type RelocationFact = string;

type CountryVisa = {
  flag: string;
  country: string;
  description: string;
  statusLabel: string;
};

type RelocationProps = {
  intro: {
    heading: ReactNode;
    body: string;
    facts: RelocationFact[];
  };
  countries: CountryVisa[];
};

export default function Relocation({ intro, countries }: RelocationProps) {
  return (
    <div className="reloc-wrap">
      <div className="reloc-left">
        <h2>{intro.heading}</h2>
        <p>{intro.body}</p>
        <div className="reloc-checks">
          {intro.facts.map((fact) => (
            <div key={fact} className="reloc-check">
              {fact}
            </div>
          ))}
        </div>
      </div>
      <div className="reloc-right">
        {countries.map((country) => (
          <div key={country.country} className="country-row">
            <span className="country-flag">{country.flag}</span>
            <div>
              <div className="country-name">{country.country}</div>
              <div className="country-visa">{country.description}</div>
            </div>
            <span className="country-readiness">{country.statusLabel}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
