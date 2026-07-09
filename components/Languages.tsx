import type { LanguageStat } from "@/data/data";

type LanguagesProps = {
  languages: LanguageStat[];
};

export default function Languages({ languages }: LanguagesProps) {
  return (
    <div className="language-grid">
      {languages.map((lang) => (
        <div key={lang.name} className="language-card">
          <div className="language-header">
            <p className="language-name">{lang.name}</p>
            <p className="language-level">{lang.level}</p>
          </div>
          <div className="language-bars">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={index < lang.dots ? "language-dot active" : "language-dot"}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
