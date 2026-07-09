import type { EducationItem } from "@/data/data";

type EducationProps = {
  items: EducationItem[];
};

export default function Education({ items }: EducationProps) {
  return (
    <div className="edu-row">
      {items.map((item) => (
        <article key={`${item.school}-${item.period}`} className="edu-card">
          <span className="edu-year">{item.period}</span>
          <div className="edu-deg">{item.degree}</div>
          <div className="edu-school">{item.school}</div>
        </article>
      ))}
    </div>
  );
}
