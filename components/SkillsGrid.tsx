import type { SkillGroup } from "@/data/data";

type SkillsGridProps = {
  groups: SkillGroup[];
};

export default function SkillsGrid({ groups }: SkillsGridProps) {
  return (
    <div className="skill-group-grid">
      {groups.map((group) => (
        <div key={group.category} className="skill-card">
          <p className="skill-card-title">{group.category}</p>
          <div className="pill-row">
            {group.items.map((item) => (
              <span key={item} className="pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
