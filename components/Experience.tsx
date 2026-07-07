import { experience } from '@/data/data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-border">
      <div className="section-container">
        <p className="text-accent2 font-mono text-sm mb-2">03. Experience</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">
          Where I&apos;ve worked
        </h2>

        <div className="relative border-l border-border pl-8 space-y-14">
          {experience.map((job) => (
            <div key={job.company + job.period} className="relative">
              <span className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full bg-bg border-2 border-accent" />

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="text-lg font-semibold text-white">
                  {job.role} · <span className="text-accent2">{job.company}</span>
                </h3>
                <p className="text-xs text-muted font-mono">{job.period}</p>
              </div>
              <p className="text-xs text-muted mb-3">{job.location}</p>
              <p className="text-muted text-sm mb-4">{job.summary}</p>

              <ul className="space-y-2 mb-4">
                {job.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-sm text-muted flex gap-2 leading-relaxed"
                  >
                    <span className="text-accent mt-1.5">▹</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs rounded-full bg-surface border border-border px-3 py-1 text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
