import type { ReactNode } from "react";

type WhyCard = {
  icon: string;
  title: string;
  description: string;
  value: string;
};

type WhySponsorProps = {
  cards: WhyCard[];
};

export default function WhySponsor({ cards }: WhySponsorProps) {
  return (
    <div className="why-grid">
      {cards.map((card) => (
        <div key={card.title} className="why-card">
          <span className="why-icon">{card.icon}</span>
          <div className="why-head">{card.title}</div>
          <p className="why-body">{card.description}</p>
          <span className="why-num">{card.value}</span>
        </div>
      ))}
    </div>
  );
}
