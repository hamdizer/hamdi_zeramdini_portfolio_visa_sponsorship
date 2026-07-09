type ImpactCard = {
  value: string;
  label: string;
};

type ImpactProps = {
  cards: ImpactCard[];
};

export default function Impact({ cards }: ImpactProps) {
  return (
    <div className="impact-row">
      {cards.map((card) => (
        <div key={card.label} className="imp-card">
          <span className="imp-num">{card.value}</span>
          <span className="imp-label">{card.label}</span>
        </div>
      ))}
    </div>
  );
}
