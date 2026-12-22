import { useLocation } from "react-router-dom";
import equipment from "./data/equipment.json";

export function EquipmentSymbol({ index }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={equipment[index][2]} />
    </svg>
  );
}

export default function ProcessDiagram() {
  const { pathname } = useLocation();
  const active = /events|chemkriti|more/i.test(pathname)
    ? 3
    : /resource|blogs|insider|achat/.test(pathname)
      ? 2
      : /member|faculty|alumni/.test(pathname)
        ? 1
        : 0;
  return (
    <div className="process-diagram" aria-hidden="true">
      <svg
        viewBox="0 0 400 148"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="square"
      >
        <defs>
          <pattern
            id="draft-grid"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r=".85" fill="currentColor" stroke="none" />
          </pattern>
        </defs>
        <rect
          x="1"
          y="1"
          width="398"
          height="146"
          fill="url(#draft-grid)"
          opacity=".22"
          stroke="none"
        />
        <g className="apparatus">
          <path d="M0 98h42m27-16V56h36v42h28m21 0h29m45 0h39V67h25m32-39h33v80h43" />
          <path
            d="M43 124h37l-6-9H49zM40 100a21 21 0 1 0 42 0 21 21 0 1 0-42 0"
            fill={active === 0 ? "var(--cyan)" : "var(--paper)"}
          />
          <path d="m53 90 18 10-18 10z" />
          <path
            d="m126 89 26 17V89l-26 17z"
            fill={active === 1 ? "var(--cyan)" : "var(--paper)"}
          />
          <path d="M139 98V77m-9 0h18" />
          <circle
            cx="206"
            cy="98"
            r="22"
            fill={active === 2 ? "var(--cyan)" : "var(--paper)"}
          />
          <path d="m184 98 12-9 20 17 12-8m-22-22V47h-32m32 73v13" />
          <rect
            x="292"
            y="19"
            width="32"
            height="101"
            rx="15"
            fill={active === 3 ? "var(--cyan)" : "var(--paper)"}
          />
          <path d="M292 40h23m9 16h-24m-8 16h23m9 16h-24m-8 16h23m-7 16v13h53" />
          <path d="m111 94 5 4-5 4m148-12 4-5 4 5m111 14 5 4-5 4" />
        </g>
        <path
          className="flow-path"
          d="M0 98h40m30-16V56h35v42h20m104 0h38V67h24m34-39h32v80h42"
        />
      </svg>
      <span className="mobile-symbol">
        <EquipmentSymbol index={active} />
      </span>
    </div>
  );
}
