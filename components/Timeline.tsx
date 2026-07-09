import type { ExperienceItem } from "@/data/data";

type TimelineProps = {
  items: ExperienceItem[];
};

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="timeline">
      {items.map((job) => (
        <div key={`${job.company}-${job.period}`} className="tl-item">
          <div className="tl-date">
            <strong>{job.period}</strong>
            {job.company} · {job.role}
          </div>
          <div className="tl-line"></div>
          <div className="tl-content">
            <div className="tl-company">{job.company}</div>
            <div className="tl-role">{job.role}</div>
            <div className="tl-loc">📍 {job.location}</div>
            <ul className="tl-list">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="stack-tags">
              {job.stack.slice(0, 8).map((tech) => (
                <span key={tech} className="stack-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
