import { EditionIndex, FestivalRecap, themes } from "./Festival";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Photo,
  Viewer,
  Tabs,
  Heading,
  Intro,
  Icon,
  useFilter,
  ResultStatus,
} from "./ui";
import archive from "./data/events.json";
import { Upcoming } from "./Upcoming";
const tabs = {
  "/events": "All events",
  "/chemkriti": "ChemKriti",
  "/more": "Workshops & more",
};
const categories = [
  "Careers & placements",
  "Workshops & technical activities",
  "Department celebrations",
  "Outreach",
];
function WorkshopArchive({ items }) {
  return categories.map((category) => {
    const entries = items.filter((item) => item.category === category);
    return entries.length ? (
      <section className="workshop-group" key={category}>
        <h2>{category}</h2>
        <Posters items={entries} />
      </section>
    ) : null;
  });
}
export function Posters({ items }) {
  const [index, set] = useState(null);
  return (
    <div className="tiles posters">
      {items.map(
        ({ title, body, image, description, date, category, subject }, i) => (
          <article key={title} className="card">
            {category && (
              <div className="poster-heading">
                <h3>{title}</h3>
                {date && <small>{date}</small>}
              </div>
            )}
            <button
              className="poster"
              aria-label={"Enlarge " + title}
              onClick={() => set(i)}
            >
              <Photo file={image} alt={title} />
              <span>
                <Icon name="expand" />
              </span>
            </button>
            <div className="pad">
              {subject && <span className="guide-subject">{subject}</span>}
              {!category && <h3>{title}</h3>}
              {description && <p>{description}</p>}
              {body.length > 190 ? (
                <details>
                  <summary>Read description</summary>
                  <p>{body}</p>
                </details>
              ) : (
                <p>{body}</p>
              )}
            </div>
          </article>
        ),
      )}
      {index !== null && (
        <Viewer
          items={items.map((x) => [x.image, x.title])}
          index={index}
          onSelect={set}
          onClose={() => set(null)}
        />
      )}
    </div>
  );
}
function ArchiveSearch({ filters }) {
  const { bar, q, group, matches } = filters;
  const results = archive
    .map((edition) => {
      const festival = edition.id !== "more";
      const title = festival ? "ChemKriti " + edition.id : "Workshops & more";
      const url = festival ? "/chemkriti" + edition.id : "/more";
      const items = edition.items.filter(
        (item) =>
          (!group || group === (festival ? "ChemKriti" : item.category)) &&
          matches(
            [title, item.title, item.body, item.date, item.category].join(" "),
          ),
      );
      return { title, url, items };
    })
    .filter((section) => section.items.length);
  return (
    <section className="archive-search" aria-labelledby="archive-title">
      <h2 id="archive-title">Find a past event</h2>
      {bar}
      {q || group ? (
        <>
          <ResultStatus
            count={results.reduce((n, r) => n + r.items.length, 0)}
            noun="event"
          />
          {results.map(({ title, url, items }) => (
            <section key={url} className="archive-results">
              <Heading title={title} to={url} link="View all" />
              <Posters items={items} />
            </section>
          ))}
        </>
      ) : (
        <nav aria-label="Browse the archive" className="archive-links">
          {results.map(({ title, url, items }) => (
            <Link key={url} to={url}>
              {title}
              <span>{items.length}</span>
            </Link>
          ))}
        </nav>
      )}
    </section>
  );
}
export default function Events({ page }) {
  const index = page === "events";
  const filters = useFilter(
    index ? ["ChemKriti", ...categories] : page === "more" ? categories : [],
    index ? "Search past events" : "Search the archive",
    "categories",
  );
  const { bar, matches, group, q } = filters;
  const searching = index && (q || group);
  const edition = archive.find((e) => e.id === page.replace("chemkriti", ""));
  const fest = page.startsWith("chemkriti");
  const intro =
    page === "events"
      ? "Events & activities"
      : page === "more"
        ? "Workshops & more"
        : "ChemKriti " + (edition?.id || "");
  const items = edition?.items.filter(
    (x) =>
      (!group || x.category === group) &&
      matches([x.title, x.body, x.date, x.category].join(" ")),
  );
  return (
    <>
      <Intro label={edition ? "Event archive" : "Student life"} title={intro}>
        {fest
          ? "The annual festival of the Department of Chemical Engineering at NIT Durgapur."
          : page === "more"
            ? "Original announcements from past events. Registration has closed."
            : "Find the next session or revisit competitions, talks and workshops."}
      </Intro>
      <section className="wrap section event-index">
        <Tabs items={tabs} active={fest ? "/chemkriti" : "/" + page} />
        {!edition && (
          <>
            <Upcoming festival={fest} />
            {index && <ArchiveSearch filters={filters} />}
          </>
        )}
        {fest && edition && (
          <Tabs
            items={{
              "/chemkriti2025": "2025",
              "/chemkriti2022": "2022",
              "/chemkriti2021": "2021",
            }}
            label="Festival editions"
            active={"/" + page}
          />
        )}
        {!edition && !searching && (
          <>
            <Heading title={fest ? "Festival editions" : "Event highlights"} />
            <EditionIndex />
            <Upcoming past festival={fest} />
            {!fest && (
              <>
                <Heading
                  title="Workshops & more"
                  to="/more"
                  link="Browse all"
                />
                <Posters items={archive[3].items.slice(0, 3)} />
              </>
            )}
          </>
        )}
        {edition && (
          <>
            {fest && (
              <>
                <nav className="jump-links" aria-label="Festival sections">
                  {edition.id === "2022" && (
                    <a href="#opening">Inauguration ↓</a>
                  )}
                  <a href="#programme">Programme ↓</a>
                </nav>
                <div className="split recap">
                  <div>
                    <small>Past edition · Registration closed</small>
                    <h2>{themes[edition.id]}</h2>
                    <FestivalRecap edition={edition} />
                    <details>
                      <summary>Original festival announcement</summary>
                      <p>{edition.description}</p>
                    </details>
                  </div>
                  <a
                    href={
                      "/media/" + encodeURIComponent(edition.image) + ".webp"
                    }
                  >
                    <Photo
                      priority
                      file={edition.image}
                      alt={intro + " poster"}
                    />
                  </a>
                </div>
                {edition.id === "2025" && (
                  <a
                    className="textlink"
                    href="https://www.linkedin.com/posts/chemical-engineering-students-society-nit-durgapur_chess-nitdgp-chemkriti2k25-activity-7294543306745618432-yEYL"
                  >
                    Read the society’s festival announcement ↗
                  </a>
                )}
                {edition.id === "2022" && (
                  <>
                    <h2 id="opening">Inauguration ceremony</h2>
                    <p>
                      Speeches by the General Secretary, faculty advisors Dr.
                      Abhiram Hens and Dr. Gopinath Haldar, and Dr. Sandip Kumar
                      Lahiri opened ChemKriti ’22. Spic Macay gave a musical
                      performance and attendees were served refreshments.
                    </p>
                    <div className="split">
                      <Photo file="INAUGURATION_1.PNG" alt="Inauguration" />
                      <Photo file="INAUGURATION_2.PNG" alt="Opening ceremony" />
                    </div>
                  </>
                )}
                <div id="programme">
                  <Heading
                    label="Original announcements"
                    title="Festival programme"
                  />
                </div>
              </>
            )}
            {bar}
            {(q || group) && <ResultStatus count={items.length} noun="event" />}
            {items.length > 0 &&
              (fest ? (
                <Posters items={items} />
              ) : (
                <WorkshopArchive items={items} />
              ))}
          </>
        )}
      </section>
    </>
  );
}
