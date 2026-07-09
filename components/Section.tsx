import type { ReactNode, CSSProperties } from "react";

type SectionProps = {
  id: string;
  tag: string;
  title: string;
  subtitle?: string;
  bg?: string;
  children: ReactNode;
};

export default function Section({
  id,
  tag,
  title,
  subtitle,
  bg,
  children,
}: SectionProps) {
  return (
    <section id={id} style={bg ? { background: bg } : undefined}>
      <span className="sec-tag">{tag}</span>
      <h2 className="sec-title">{title}</h2>
      {subtitle ? <p className="sec-sub">{subtitle}</p> : null}
      {children}
    </section>
  );
}
