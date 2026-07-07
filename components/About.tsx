import { personalInfo, education } from '@/data/data';

const stats = [
  { label: 'Years of experience', value: '4+' },
  { label: 'Companies worked with', value: '5' },
  { label: 'Avg. metric improvement', value: '35%' },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-border">
      <div className="section-container">
        <p className="text-accent2 font-mono text-sm mb-2">01. About</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">Who I am</h2>

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3 space-y-4 text-muted leading-relaxed">
            <p>{personalInfo.summary}</p>
            <p>
              I&apos;ve spent my career working across healthcare, real
              estate, gaming, and training platforms — shipping features that
              directly move business metrics like resolution time, booking
              accuracy, and user engagement. I care as much about a clean
              component API as I do about the number it eventually moves.
            </p>
            <p>
              Based in {personalInfo.location}, currently open to full-time
              and freelance Full Stack opportunities.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-bold text-gradient">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-sm font-semibold mb-4 text-white">
                Education
              </p>
              <ul className="space-y-5">
                {education.map((ed) => (
                  <li key={ed.school} className="relative pl-5">
                    <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-accent" />
                    <p className="text-sm font-medium text-white">
                      {ed.school}
                    </p>
                    <p className="text-xs text-muted mt-0.5">{ed.degree}</p>
                    <p className="text-xs text-muted/70 mt-0.5">
                      {ed.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
