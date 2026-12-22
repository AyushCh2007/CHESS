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
    <section className="hero pattern">
      <div className="wrap split">
        <div className="pitch">
          <div className="mast">
            <span>
              <Icon name="atom" size={19} /> NIT Durgapur
            </span>
            <span>Est. 2020</span>
          </div>
          <h1>
            Chemical
            <br />
            Engineering
            <br />
            <em>Students’ Society</em>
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
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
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
              <span key={title}>{title}</span>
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
        <Link to="/chemeinsider">
          <span className="unit-brand">
            <EquipmentSymbol index={0} />
            Chem-E-Insider
          </span>
          <strong>
            Explore the equipment <Icon name="arrow-right" />
          </strong>
        </Link>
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
          ["users", members.length, "Team members", "/member"],
          ["graduation-cap", alumni.length, "Alumni", "/alumni"],
          ["monitor-play", "12+", "Webinars", "/events"],
          ["book-open", "3+", "Courses", "/about"],
        ].map(([icon, value, label, to]) => (
          <Link to={to} key={label}>
            <span className="mark">
              <Icon name={icon} size={29} />
            </span>
            <div>
              <strong>{value}</strong>
              {label}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
export function JoinBanner() {
  return (
    <div className="wrap">
      <div className="joinbox">
        <div>
          <h2>Find your place at ChESS</h2>
          <p>Help plan a festival, share your ideas or mentor a student.</p>
        </div>
        <Action to="/join" icon="arrow-up-right">
          Get involved
        </Action>
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <section className="wrap section">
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
                "/gallery",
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
      <section className="tint">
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
      <section className="wrap section">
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
      </section>
      <section className="wrap section compact">
        <Heading
          label="Gallery"
          title="Life at ChESS"
          to="/gallery"
          link="View gallery"
        />
        <Gallery items={[gallery[8], gallery[6], gallery[7]]} />
      </section>
      <JoinBanner />
    </>
  );
}
