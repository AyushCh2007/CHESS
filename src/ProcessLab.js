import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Viewer } from "./ui";
import guides from "./data/insider.json";
import equipment from "./data/equipment.json";

const units = [
  {
    name: "Feed tank",
    title: "Feed tank",
    text: "The tank holds liquid feed and buffers changes in supply before the pump draws it into the line.",
  },
  {
    name: "Pump",
    title: "Centrifugal pump",
    text: "A spinning impeller adds energy to the liquid. Compare it with the piston in a reciprocating pump.",
    guide: 0,
  },
  {
    name: "Valve",
    title: "Control valve",
    text: "A narrower opening increases resistance. Use the flow control to see the stream slow down.",
    guide: 1,
  },
  {
    name: "Exchanger",
    title: "Heat exchanger",
    text: "A second stream warms the feed across a metal wall. The two fluids stay separate.",
    guide: 2,
  },
  {
    name: "Reactor",
    title: "Stirred tank reactor",
    text: "The motor turns an agitator to mix reactants and distribute heat. The mixture flows on to separation.",
  },
  {
    name: "Column",
    title: "Distillation column",
    text: "Vapour rises through the trays as liquid descends. More volatile components concentrate near the top.",
    guide: 3,
  },
];
const images = equipment
  .map(([, key]) => guides.find((g) => g.title.includes(key)))
  .map((g) => [g.image, g.title]);

function Apparatus({ index }) {
  switch (index) {
    case 0:
      return (
        <>
          <path d="M22 90V34Q60 5 98 34V90Q60 107 22 90Z" fill="var(--paper)" />
          <path
            d="M22 51Q42 43 60 51T98 51V90Q60 107 22 90Z"
            fill="var(--cyan)"
          />
          <path d="M22 35H98M31 94V104H20M89 94V104H100M45 24V15H61V23M32 45H43M32 56H39M32 67H43M32 78H39" />
        </>
      );
    case 1:
      return (
        <>
          <path d="M30 99L45 81H75L90 99ZM22 99H98" fill="var(--yellow)" />
          <circle cx="60" cy="60" r="35" fill="var(--paper)" />
          <circle cx="60" cy="60" r="28" fill="var(--cyan)" />
          <g className="rotor">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path
                key={angle}
                transform={"rotate(" + angle + " 60 60)"}
                d="M60 60Q55 44 70 37Q64 47 68 57Z"
                fill="var(--black)"
              />
            ))}
          </g>
          <circle cx="60" cy="60" r="6" fill="var(--yellow)" />
        </>
      );
    case 2:
      return (
        <>
          <path d="M60 60V27M47 27H73V40H47Z" fill="var(--paper)" />
          <path d="M21 36L99 84V36L21 84Z" fill="var(--yellow)" />
          <path d="M17 34V86M103 34V86" strokeWidth="5" />
          <g className="valve-stem">
            <path d="M60 25V11M38 10H82V17H38Z" fill="var(--pink)" />
          </g>
          <circle
            className="valve-disc"
            cx="60"
            cy="60"
            r="11"
            fill="var(--cyan)"
          />
        </>
      );
    case 3:
      return (
        <>
          <path
            d="M30 34V17H17M90 86V103H103"
            stroke="var(--pink)"
            strokeWidth="8"
          />
          <rect
            x="8"
            y="32"
            width="104"
            height="56"
            rx="19"
            fill="var(--paper)"
          />
          <path d="M20 31V89M100 31V89M38 32V67M60 88V53M82 32V67" />
          <path
            className="hot-tubes"
            d="M26 44H94M26 60H94M26 76H94"
            strokeWidth="6"
            stroke="var(--pink)"
          />
        </>
      );
    case 4:
      return (
        <>
          <rect
            x="23"
            y="28"
            width="74"
            height="74"
            rx="20"
            fill="var(--paper)"
          />
          <path
            d="M23 53Q42 63 60 53T97 53V82Q97 102 77 102H43Q23 102 23 82Z"
            fill="var(--pink)"
          />
          <path d="M60 22V91M16 46H104M34 100V109M86 100V109" />
          <rect x="46" y="6" width="28" height="17" fill="var(--yellow)" />
          <path
            className="agitator"
            d="M34 69L60 76L86 69V81L60 76L34 81Z"
            fill="var(--paper)"
          />
        </>
      );
    default:
      return (
        <>
          <rect
            x="35"
            y="9"
            width="50"
            height="102"
            rx="20"
            fill="var(--paper)"
          />
          <path
            d="M37 28H74V33H37ZM83 48H46V53H83ZM37 68H74V73H37ZM83 88H46V93H83Z"
            fill="var(--cyan)"
          />
          {[38, 58, 78, 98].map((y) => (
            <circle
              className="vapour"
              key={y}
              cx={y % 40 === 18 ? 53 : 67}
              cy={y}
              r="4"
              fill="var(--yellow)"
            />
          ))}
          <path d="M78 16H103V30H116M78 104H116" stroke="var(--paper)" />
        </>
      );
  }
}

export default function ProcessLab() {
  const [selected, select] = useState(1);
  const [paused, pause] = useState(false);
  const [slow, restrict] = useState(false);
  const [photo, show] = useState(null);
  const panel = useRef(null);
  const unit = units[selected];
  useEffect(() => {
    const element = panel.current;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) =>
      element.classList.toggle("offscreen", !entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className="wrap lab"
      id="process"
      aria-labelledby="lab-title"
      ref={panel}
      data-slow={slow}
      data-paused={paused || photo !== null}
    >
      <div className="lab-head">
        <div>
          <h2 id="lab-title">Inside a chemical plant</h2>
          <p>Select a unit to see how it works.</p>
        </div>
        <div className="lab-controls">
          <button
            onClick={() => {
              restrict(!slow);
              select(2);
            }}
          >
            {slow ? "Full flow" : "Reduce flow"}
          </button>
          <button className="lab-pause" onClick={() => pause(!paused)}>
            {paused ? "▶ Resume" : "Ⅱ Pause"}
          </button>
        </div>
      </div>
      <div className="plant">
        {units.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === selected}
            onClick={() => select(i)}
            aria-controls="unit-detail"
          >
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              fill="none"
              stroke="var(--black)"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              <path
                className="pipe"
                d={i === 0 ? "M60 60H120" : i === 5 ? "M0 60H60" : "M0 60H120"}
                stroke="var(--cyan)"
                strokeWidth="6"
              />
              <Apparatus index={i} />
            </svg>
            <span>{name}</span>
          </button>
        ))}
        <div className="pipe-bend" aria-hidden="true" />
      </div>
      <div className="unit-detail" id="unit-detail">
        <div aria-live="polite">
          <h3>{unit.title}</h3>
          <p>
            {selected === 2 && (
              <strong>{slow ? "Reduced flow. " : "Full flow. "}</strong>
            )}
            {unit.text}
          </p>
        </div>
        {unit.guide !== undefined ? (
          <button className="btn" onClick={() => show(unit.guide)}>
            {selected === 1 ? "Compare pumps" : "View guide"} ↗
          </button>
        ) : (
          <Link className="btn" to="/chemeinsider">
            All guides →
          </Link>
        )}
      </div>
      {photo !== null && (
        <Viewer
          items={images}
          index={photo}
          onSelect={show}
          onClose={() => show(null)}
        />
      )}
    </section>
  );
}
