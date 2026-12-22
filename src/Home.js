import Membership from "./Membership";
import ProcessLab from "./ProcessLab";
import { Instrument } from "./PlantNavigation";
import { EquipmentSymbol } from "./ProcessDiagram";
import equipment from "./data/equipment.json";
import { EditionFeature } from "./Festival";
import { useSwipe } from "./Motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Action, Photo, Gallery, Heading, Icon, gallery, Viewer } from "./ui";
import { Upcoming } from "./Upcoming";
import members from "./data/member.json";
import alumni from "./data/alumni.json";
function Hero() {
  const [position, set] = useState(0),
    [full, show] = useState(false);
  const slides = gallery.slice(0, 5);
  const swipe = useSwipe(step, () => show(true));
  const [file, title] = slides[position];
  function step(by) {
    set((position + by + slides.length) % slides.length);
  }
  return (
    <section className="hero pattern" id="welcome">
      <div className="technical-type" aria-hidden="true">
        <span>
          Thermodynamics · Fluid mechanics · Heat transfer · Process control
        </span>
        <span>
          Mass transfer · Reaction engineering · Distillation · Process design
        </span>
      </div>
      <div className="wrap split">
        <div className="pitch">
          <div className="mast">
            <span>
              <Icon name="atom" size={19} /> NIT Durgapur
            </span>
            <span>Est. 2020</span>
          </div>
          <h1>
            <span>Chemical</span> <span>Engineering</span>{" "}
            <span>
              <em>Students’ Society</em>
            </span>
          </h1>
          <p>
            Connecting students, faculty and alumni through industry webinars,
            hands-on workshops and our flagship festival, ChemKriti.
          </p>
          <div className="actions">
            <Action to="/chemkriti">Explore ChemKriti</Action>
            <Action className="secondary" to="/member" icon={null}>
              Our Team
            </Action>
          </div>
        </div>
        <div
          className="frame"
          aria-label="Campus photographs"
          role="region"
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const delta = e.key === "ArrowLeft" ? -1 : 1;
            if (e.target.closest(".dots")) {
              const buttons = e.currentTarget.querySelectorAll(".dots button");
              buttons[
                (position + delta + slides.length) % slides.length
              ]?.focus({ preventScroll: true });
            }
            step(delta);
          }}
        >
          <button
            className="heroimg"
            aria-label={"Enlarge " + title}
            {...swipe}
          >
            <Photo slide responsive priority file={file} alt={title} />
            <span key={title} className="photo-number" aria-hidden="true">
              {String(position + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
          </button>
          <div className="slidebar">
            <strong className="caption" aria-live="polite">
              <span key={title}>
                {title}
                <span className="sr-only">
                  , {position + 1} of {slides.length}
                </span>
              </span>
            </strong>
            <div className="dots">
              {slides.map((s, i) => (
                <button
                  key={s[0]}
                  onClick={() => set(i)}
                  aria-label={"Show " + s[1]}
                  aria-pressed={i === position}
                />
              ))}
            </div>
            <button
              className="round"
              onClick={() => step(-1)}
              aria-label="Previous photo"
            >
              <Icon name="arrow-left" />
            </button>
            <button
              className="round"
              onClick={() => step(1)}
              aria-label="Next photo"
            >
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </div>
      <div className="wrap process-link">
        <div className="lab-shortcuts">
          <Link to="/chemeinsider" className="unit-brand">
            <EquipmentSymbol index={0} />
            Chem-E-Insider
          </Link>
          <a href="#process">
            <strong>
              Explore the equipment <Icon name="arrow-right" />
            </strong>
          </a>
        </div>
        <nav className="unit-nav" aria-label="Equipment guides">
          {equipment.map(([title, query], i) => (
            <Link
              key={query}
              to={"/chemeinsider?q=" + encodeURIComponent(query)}
            >
              <EquipmentSymbol index={i} />
              <span>{title}</span>
            </Link>
          ))}
        </nav>
      </div>
      {full && (
        <Viewer
          filmstrip
          items={slides}
          index={position}
          onSelect={set}
          onClose={() => show(false)}
        />
      )}
    </section>
  );
}
export function Stats() {
  return (
    <div className="impact">
      <div className="wrap metrics">
        {[
          [members.length, "Team members", "/member"],
          [alumni.length, "Alumni", "/alumni"],
          ["12+", "Webinars", "/more?q=webinar"],
          ["3+", "Courses", "/about#courses"],
        ].map(([value, label, to], index) => (
          <Link to={to} key={label} aria-label={value + " " + label}>
            <Instrument index={index} />
            <div>
              <strong className="counter">
                {String(value)
                  .split("")
                  .map((digit, i) =>
                    digit === "+" ? (
                      digit
                    ) : (
                      <span key={i}>
                        <b>{digit}</b>
                      </span>
                    ),
                  )}
              </strong>
              {label}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ProcessLab />
      <section className="wrap section" id="highlights">
        <Heading
          label="Events"
          title="Event highlights"
          to="/events"
          link="All events"
        />
        <Upcoming featured />
        <div className="home-features">
          <EditionFeature />
          <div className="tiles features">
            {[
              [
                "Workshops & webinars",
                "From the archive",
                "Events.JPG",
                "/more",
              ],
              [
                "Teachers’ Day",
                "Campus life",
                "Teachersdaypic.JPG",
                "/gallery#celebrations",
              ],
            ].map(([title, tag, file, to]) => (
              <Link className="card" key={title} to={to}>
                <span className="print">
                  <Photo file={file} responsive />
                </span>
                <div className="pad">
                  <small>{tag}</small>
                  <h3>
                    {title}
                    <Icon name="arrow-up-right" />
                  </h3>
                  {to === "/more" && (
                    <p>
                      Explore Project: Placement, a two-day student workshop on
                      résumés and interview preparation.
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="tint society-story" id="society">
        <div className="wrap split section">
          <Photo
            file="Group-Photo.jpeg"
            responsive
            alt="ChESS members together at NIT Durgapur"
          />
          <div>
            <Heading label="Who we are" title="A student-led society" />
            <p>
              ChESS brings students, faculty and alumni of the Department of
              Chemical Engineering together at NIT Durgapur. We run workshops,
              host industry speakers and organise ChemKriti, our departmental
              festival.
            </p>
            <div className="actions">
              <Action to="/member">Meet the team</Action>
              <Action to="/about" className="secondary">
                Our story
              </Action>
            </div>
          </div>
        </div>
      </section>
      <section className="notebook" id="library">
        <div className="wrap section">
          <Heading
            label="Learn with ChESS"
            title="Student resources"
            to="/resources"
            link="Open library"
          />
          <div className="tiles resource-deck">
            {[
              [
                "briefcase-business",
                "Placement stories",
                "Read first-hand accounts of tests, interviews and campus offers.",
                "/blogs",
              ],
              [
                "video",
                "A Chat With ChESS",
                "Watch graduates discuss their careers and interview preparation.",
                "/achatwithchess",
              ],
              [
                "flask-conical",
                "Chem-E-Insider",
                "Explore illustrated guides to chemical engineering equipment.",
                "/chemeinsider",
              ],
            ].map(([icon, title, desc, url]) => (
              <Link to={url} key={url} className="card pad">
                <span className="resource-print" aria-hidden="true">
                  <EquipmentSymbol
                    index={
                      url === "/blogs" ? 0 : url === "/achatwithchess" ? 1 : 3
                    }
                  />
                </span>
                <span className="mark">
                  <Icon name={icon} />
                </span>
                <h3>
                  {title}
                  <Icon name="arrow-up-right" />
                </h3>
                <p>{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section photo-spread" id="photos">
        <Heading
          label="Gallery"
          title="Life at ChESS"
          to="/gallery"
          link="View gallery"
        />
        <Gallery items={[gallery[8], gallery[6], gallery[7]]} />
      </section>
      <Membership />
    </>
  );
}
