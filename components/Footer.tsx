import { personalInfo } from '@/data/data';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. All rights
          reserved.
        </p>
        <p>Built with Next.js.</p>
      </div>
    </footer>
  );
}
