import { useState } from "react";
import { Link } from "react-router-dom";
import { Photo, Icon, Action } from "./ui";
import editions from "./data/events.json";
import { EquipmentSymbol } from "./ProcessDiagram";
const festivals = editions.filter((edition) => edition.image);
export const themes = {
  2025: "Innovate, Engineer, Excel",
  2022: "Engineer the Process of Life",
  2021: "Discover the Chemical Engineer in You",
};
const recaps = {
  2025: "Five events brought networking, strategy, coding and student talent into one departmental programme.",
  2022: "The hybrid edition opened in the Main Academic Building, with online competitions and an in-person closing ceremony.",
  2021: "The first ChemKriti programme ran from 9 to 11 April under the theme “Discover the Chemical Engineer in You”.",
};
export function FestivalRecap({ edition }) {
  return (
    <>
      <p>{recaps[edition.id]}</p>
      {edition.sponsors?.length > 0 && (
        <p>Supported by {edition.sponsors.join(", ")}</p>
      )}
      {edition.winners?.map((w) => (
        <figure key={w.name}>
          {w.image && <Photo file={w.image} alt={w.name} />}
          <figcaption>
            {w.event} · {w.name}
          </figcaption>
        </figure>
      ))}
      {edition.highlights && (
        <Action to={edition.highlights}>Watch festival highlights</Action>
      )}
    </>
  );
}
function Ribbon({ children }) {
  return (
    <div className="ribbon" aria-hidden="true">
      <div>
        {[0, 1].map((copy) => (
          <span key={copy}>{children} ✦ </span>
        ))}
      </div>
    </div>
  );
}

export function EditionFeature() {
  const [paused, setPaused] = useState(false);
  const edition = festivals[0];
  return (
    <article className="edition-feature" data-paused={paused}>
      <div className="festival-bands">
        <Ribbon>
          {edition.items
            .map((item) => item.title.replace(/ 20[0-9]{2}$/, ""))
            .join(" ✦ ")}
        </Ribbon>
        <Ribbon>ChemKriti ✦ Innovate ✦ Engineer ✦ Excel ✦ NIT Durgapur</Ribbon>
      </div>
      <button
        className="ribbon-toggle"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Resume festival animation" : "Pause festival animation"
        }
      >
        <svg
          viewBox="0 0 20 20"
          width="18"
          height="18"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d={paused ? "M5 2L18 10L5 18Z" : "M4 3H8V17H4Z M12 3H16V17H12Z"}
          />
        </svg>
      </button>
      <div className="edition-type">
        <small>Department festival archive</small>
        <h3>
          ChemKriti <span>{edition.id}</span>
        </h3>
        <strong>{themes[edition.id]}</strong>
        <FestivalRecap edition={edition} />
        <Action to={"/chemKriti" + edition.id}>Explore the programme</Action>
      </div>
      <Link
        className="edition-print"
        to={"/chemKriti" + edition.id}
        aria-label={"Explore ChemKriti " + edition.id}
      >
        <Photo
          file={edition.image}
          alt={"ChemKriti " + edition.id + " poster"}
        />
      </Link>
    </article>
  );
}
export function EditionIndex() {
  return (
    <>
      <EditionFeature />
      <nav className="edition-index" aria-label="Earlier editions">
        {festivals.slice(1).map((edition) => (
          <Link key={edition.id} to={"/chemKriti" + edition.id}>
            <Photo file={edition.image} alt="" />
            <div>
              <small>{edition.items.length} events</small>
              <h3>ChemKriti {edition.id}</h3>
              <span>{themes[edition.id]}</span>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
        ))}
      </nav>
    </>
  );
}
export function Timeline() {
  const entries = [
    ["2020", "ChESS founded", "/about#founding"],
    ...festivals
      .slice()
      .reverse()
      .map((e, i) => [
        e.id,
        ["First ChemKriti", "Hybrid festival", "ChemKriti 2025"][i] ||
          "ChemKriti",
        "/chemKriti" + e.id,
      ]),
  ];
  return (
    <ol className="history-line">
      {entries.map(([year, title, path], i) => (
        <li key={year}>
          <Link to={path}>
            <EquipmentSymbol index={i % 4} />
            <strong>{year}</strong>
            <span>{title}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
