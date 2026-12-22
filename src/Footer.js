import { Link } from "react-router-dom";
import { email, socials, Photo, Icon } from "./ui";
import { recruitmentOpen } from "./Upcoming";

// A single process line connects the feed tank, pump, exchanger and tray column.
function ProcessLine() {
  return (
    <svg
      className="footer-process"
      viewBox="0 0 548 132"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      aria-hidden="true"
    >
      <path d="M2 32H58V50M58 104V119H130V80H451M451 22V9H528V80H492M451 110V119H546" />
      <path
        className="footer-stream"
        d="M2 32H58V50M58 104V119H130V80H451M451 22V9H528V80H492M451 110V119H546"
      />
      <g stroke="var(--black)" fill="var(--cyan)">
        <rect x="21" y="48" width="74" height="58" rx="12" />
        <path
          d="M21 69Q39 60 58 69T95 69V60Q95 48 83 48H33Q21 48 21 60Z"
          fill="var(--paper)"
        />
        <path d="M58 41V91M43 84L73 94V84L43 94Z" fill="var(--pink)" />
        <path d="M153 111L178 80L203 111Z" fill="var(--lime)" />
        <circle cx="178" cy="80" r="25" fill="var(--lime)" />
        <path d="M169 68L190 80L169 92Z" fill="var(--black)" />
        <path d="M232 66L268 94V66L232 94Z" fill="var(--pink)" />
        <path d="M250 80V57M238 57H262" stroke="var(--paper)" />
        <rect
          x="296"
          y="57"
          width="91"
          height="46"
          rx="22"
          fill="var(--yellow)"
        />
        <path d="M301 80H320L330 66L343 94L355 66L365 80H382" />
        <rect
          x="423"
          y="18"
          width="56"
          height="94"
          rx="20"
          fill="var(--pink)"
        />
        <path d="M423 40H462V47M479 57H440V64M423 74H462V81M479 91H440V98" />
      </g>
      <path d="M178 54V38M317 57V29H389M366 103V119H295" />
      <circle cx="178" cy="24" r="14" fill="var(--graphite)" />
      <path d="M171 30L184 18" stroke="var(--cyan)" />
      <path
        d="M111 114L120 119L111 124M218 75L227 80L218 85M399 75L408 80L399 85M531 114L540 119L531 124"
        stroke="var(--lime)"
        strokeWidth="4"
      />
    </svg>
  );
}

export function returnToTop() {
  document.querySelector("header .brand")?.focus({ preventScroll: true });
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
export default function Footer() {
  const links = {
    Explore: {
      About: "/about",
      Events: "/events",
      ChemKriti: "/chemkriti",
      Gallery: "/gallery",
      Resources: "/resources",
    },
    Community: {
      Team: "/member",
      Alumni: "/alumni",
      Faculty: "/faculty",
      [recruitmentOpen() ? "Apply to ChESS" : "Membership"]: "/join",
      "Contact & updates": "/contact",
    },
  };
  return (
    <footer>
      <div className="wrap">
        <div className="footer-mast">
          <Link to="/" aria-label="ChESS home" className="footer-name">
            Ch<span>ESS</span>
          </Link>
          <ProcessLine />
        </div>
        <div className="footgrid">
          <div>
            <div className="institute">
              <Photo file="LOGO.png" /> NIT Durgapur
            </div>
            <p>
              Chemical Engineering Students’ Society
              <br />
              National Institute of Technology Durgapur
              <br />
              West Bengal, India
            </p>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <nav key={title} aria-label={"Footer " + title}>
              <h3>{title}</h3>
              {Object.entries(items).map(([label, to]) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
          <div>
            <h3>Get in touch</h3>
            <a href={"mailto:" + email}>{email}</a>
            <div className="footer-socials">
              {Object.entries(socials).map(([name, url]) => (
                <a key={name} href={url}>
                  {name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="copy">
          © {new Date().getFullYear()} ChESS, NIT Durgapur
          <button type="button" onClick={returnToTop}>
            Back to top <Icon name="arrow-left" size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}
