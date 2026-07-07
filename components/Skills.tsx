import { skills, languages } from '@/data/data';

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border">
      <div className="section-container">
        <p className="text-accent2 font-mono text-sm mb-2">02. Skills</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">
          Technologies I work with
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/50 transition-colors"
            >
              <p className="text-sm font-semibold text-white mb-4">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs rounded-full border border-border px-3 py-1 text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface p-6 grid sm:grid-cols-3 gap-6">
          {languages.map((lang) => (
            <div key={lang.name}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-white">{lang.name}</p>
                <p className="text-xs text-muted">{lang.level}</p>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 rounded-full ${
                      i < lang.dots ? 'bg-accent' : 'bg-border'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
