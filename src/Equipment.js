import { useState } from "react";
import { Viewer, Icon } from "./ui";
import topics from "./data/insider.json";
import equipment from "./data/equipment.json";
import { EquipmentSymbol } from "./ProcessDiagram";
export default function Equipment() {
  const [index, set] = useState(null);
  const primary = equipment
    .map(([, key]) => topics.find((item) => item.title.includes(key)))
    .filter(Boolean);
  if (primary.length !== equipment.length) return null;
  const others = topics.filter((t) => !primary.includes(t));
  const items = [...primary, ...others].map((t) => [t.image, t.title]);
  return (
    <div className="equipment card pad notebook-tools">
      <h3>Explore the equipment</h3>
      <p>Select a symbol to open its illustrated guide.</p>
      <div>
        {equipment.map(([title, key], i) => (
          <button key={key} onClick={() => set(i)}>
            <EquipmentSymbol index={i} />
            {title}
            <Icon name="arrow-up-right" size={15} />
          </button>
        ))}
      </div>
      <details className="guide-index">
        <summary>More illustrated guides ({others.length})</summary>
        <ul>
          {others.map((t, i) => (
            <li key={t.title}>
              <button onClick={() => set(primary.length + i)}>
                {t.title} ↗
              </button>
            </li>
          ))}
        </ul>
      </details>
      {index !== null && (
        <Viewer
          items={items}
          index={index}
          onClose={() => set(null)}
          onSelect={set}
        />
      )}
    </div>
  );
}
