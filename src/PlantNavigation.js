import { useEffect, useState } from "react";
import { Icon } from "./ui";
import { EquipmentSymbol } from "./ProcessDiagram";

const stops = [
  ["welcome", "Home", 0],
  ["process", "Process", 1],
  ["highlights", "Events", 3],
  ["society", "About", 0],
  ["library", "Resources", 2],
  ["photos", "Gallery", 3],
  ["membership", "Membership", 1],
];

export default function PlantNavigation() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sections = stops.map(([id]) => document.getElementById(id));
    let frame;
    function update() {
      frame = null;
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      let current = 0;
      sections.forEach((section, i) => {
        if (
          section &&
          section.getBoundingClientRect().top <=
            Math.max(115, window.innerHeight * 0.36)
        )
          current = i;
      });
      setActive(atEnd ? sections.length - 1 : current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <nav
      className="plant-nav"
      aria-label="Homepage sections"
      style={{ "--progress": active / (stops.length - 1) }}
    >
      {stops.map(([id, label, icon], index) => (
        <a
          href={"#" + id}
          aria-label={label}
          aria-current={active === index ? "location" : undefined}
          key={id}
        >
          <EquipmentSymbol index={icon} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function Instrument({ index }) {
  return (
    <span className="instrument" aria-hidden="true">
      {index === 0 && <Icon name="users" size={29} />}
      {index === 1 && (
        <svg viewBox="0 0 60 60">
          <rect
            x="18"
            y="6"
            width="24"
            height="48"
            fill="var(--paper)"
            stroke="currentColor"
            strokeWidth="3"
          />
          <rect
            className="level"
            x="20"
            y="20"
            width="20"
            height="32"
            fill="var(--cyan)"
          />
          <path
            d="M18 14H32M18 22H27M18 30H32M18 38H27M18 46H32"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      )}
      {index === 2 && (
        <svg viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r="24"
            stroke="currentColor"
            fill="var(--paper)"
            strokeWidth="3"
          />
          <path
            d="M12 30H17M17 17L21 21M30 12V17M43 17L39 21M48 30H43"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M30 30L42 19"
            className="needle"
            stroke="currentColor"
            strokeWidth="4"
          />
          <circle cx="30" cy="30" r="4" />
        </svg>
      )}
      {index === 3 && (
        <svg viewBox="0 0 60 60">
          <rect
            x="6"
            y="12"
            width="48"
            height="36"
            rx="2"
            fill="var(--graphite)"
          />
          <path
            d="M10 30H18L23 21L30 39L37 21L42 30H50"
            className="signal"
            fill="none"
            stroke="var(--lime)"
            strokeWidth="3"
          />
        </svg>
      )}
    </span>
  );
}
