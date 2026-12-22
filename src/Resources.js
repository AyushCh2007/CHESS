import { readMinutes, experienceSections } from "./ArticleText";
import { EquipmentSymbol } from "./ProcessDiagram";
import Equipment from "./Equipment";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Photo,
  Icon,
  Intro,
  Action,
  Tabs,
  useFilter,
  slug,
  NotFound,
} from "./ui";
import { Posters } from "./Events";
import stories from "./data/stories.json";
import talks from "./data/talks.json";
import insider from "./data/insider.json";
const sections = {
  "/resources": "All resources",
  "/blogs": "Placement stories",
  "/achatwithchess": "A Chat With ChESS",
  "/chemeinsider": "Chem-E-Insider",
};
function collectionLabel(count, curated) {
  return curated ? (
    <span className="collection-count">3 featured · {count} total</span>
  ) : (
    "(" + count + ")"
  );
}
function Story({ story }) {
  return (
    <Link className="card pad" to={"/blogs/" + slug(story.name)}>
      <small>{story.company}</small>
      <h3>
        {story.name}
        <Icon name="arrow-up-right" />
      </h3>
      <p>
        {(
          story.body
            .match(
              /[^.!?]*(?:aptitude|technical interview|written test|group discussion)[^.!?]*[.!?]/i,
            )?.[0]
            ?.trim() || story.body
        )
          .slice(0, 145)
          .split(" ")
          .slice(0, -1)
          .join(" ")}
        …
      </p>
      <span className="readtime">{readMinutes(story.body)} min read</span>
    </Link>
  );
}
function Article({ entry }) {
  useEffect(() => {
    document.title =
      entry.name + " · " + entry.company + " | ChESS NIT Durgapur";
  }, [entry]);
  const related = stories.filter(
    (x) =>
      x !== entry && x.company.toLowerCase() === entry.company.toLowerCase(),
  );
  const sections = experienceSections(entry.body);
  return (
    <article className="wrap section article">
      <Link className="textlink" to="/blogs">
        <Icon name="arrow-left" />
        Placement stories
      </Link>
      <h1>
        {entry.name}’s placement experience at {entry.company}
      </h1>
      <p className="byline">
        By {entry.name} · {readMinutes(entry.body)} min read
      </p>
      <a className="textlink" href={entry.contact}>
        {entry.contact.startsWith("mailto") ? "Email author" : "LinkedIn"} ↗
      </a>
      {readMinutes(entry.body) >= 3 && sections.length > 1 && (
        <nav className="jump-links" aria-label="Story sections">
          {sections.map(({ heading }) => (
            <a key={heading} href={"#" + slug(heading)}>
              {heading} ↓
            </a>
          ))}
        </nav>
      )}
      {sections.map(({ heading, paragraphs }) => (
        <section className="story-section" key={heading}>
          <h2 id={slug(heading)}>{heading}</h2>
          {paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </section>
      ))}
      <Action
        to={"/resources?q=" + encodeURIComponent(entry.company.split(" ")[0])}
      >
        Search related resources
      </Action>
      {related.length > 0 && (
        <>
          <h2>More stories</h2>
          {related.map((x) => (
            <Story key={x.name} story={x} />
          ))}
        </>
      )}
    </article>
  );
}
function Talk({ talk }) {
  const [watch, set] = useState(false);
  return (
    <article className="card">
      {watch ? (
        <iframe
          title={talk.title}
          src={
            "https://www.youtube-nocookie.com/embed/" +
            talk.video +
            "?autoplay=1"
          }
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          className="play episode"
          aria-label={"Play interview with " + talk.guest}
          onClick={() => set(true)}
        >
          <span className="episode-heading">
            A Chat With ChESS <b>EP. {String(talk.episode).padStart(2, "0")}</b>
          </span>
          <span className="episode-guest">{talk.guest}</span>
          <span className="episode-company">{talk.company}</span>
          {talk.portrait ? (
            <Photo file={talk.portrait} alt="" />
          ) : (
            <span className="episode-symbol">
              <EquipmentSymbol index={talk.episode % 4} />
            </span>
          )}
          <span className="episode-play">
            <Icon name="play" size={15} /> Play interview
          </span>
        </button>
      )}
      <div className="pad">
        <h3>{talk.role}</h3>
        <p>{talk.topic}</p>
        <details>
          <summary>About the interview</summary>
          <p>{talk.title}</p>
          <p>{talk.body}</p>
          {talk.link && (
            <a className="textlink" href={talk.link}>
              Interview topics ↗
            </a>
          )}
        </details>
        <a className="textlink" href={"https://youtu.be/" + talk.video}>
          Watch on YouTube ↗
        </a>
      </div>
    </article>
  );
}
export default function Resources({ page }) {
  const { slug: id } = useParams();
  const all = page === "resources",
    written = all || page === "blogs";
  const { group, bar, matches, q } = useFilter(
    written
      ? [...new Set(stories.map((x) => x.company.toUpperCase()))].sort()
      : [],
    page === "achatwithchess"
      ? "Search guests or companies"
      : page === "chemeinsider"
        ? "Search equipment or processes"
        : "Search by company, person or topic",
  );
  if (id) {
    const entry = stories.find((x) => slug(x.name) === id);
    return entry ? <Article entry={entry} /> : <NotFound />;
  }
  const curated = all && !q && !group;
  const rows = written
    ? stories.filter(
        (x) =>
          (!group || x.company.toUpperCase() === group) &&
          matches(x.name + " " + x.company + " " + x.body),
      )
    : [];
  const videos =
    all || page === "achatwithchess"
      ? talks.filter(
          (x) =>
            matches(
              [
                x.title,
                x.body,
                x.description,
                x.guest,
                x.company,
                x.role,
                x.topic,
              ].join(" "),
            ) &&
            (!group || x.title.toUpperCase().includes(group.split(" ")[0])),
        )
      : [];
  const info =
    !group && (all || page === "chemeinsider")
      ? [...insider]
          .sort((a, b) => b.body.slice(-4) - a.body.slice(-4))
          .filter((x) =>
            matches(
              [
                x.title,
                x.body,
                x.description,
                x.guest,
                x.company,
                x.role,
                x.topic,
              ].join(" "),
            ),
          )
      : [];
  return (
    <>
      <Intro
        label="Resource library"
        title={all ? "Student resources" : sections["/" + page]}
      >
        {{
          blogs:
            "First-hand accounts of campus interviews, aptitude tests and job offers.",
          achatwithchess:
            "Campus placement conversations with Chemical Engineering alumni on the ChESS YouTube channel.",
          chemeinsider:
            "Technical infographics on chemical engineering processes and equipment.",
        }[page] ||
          "Search placement experiences, alumni interviews and engineering infographics."}
      </Intro>
      <section
        className={
          "wrap section resource-index" +
          (all || page === "chemeinsider" ? " lab-notes" : "")
        }
      >
        {!all && <Tabs items={sections} active={"/" + page} />}
        {page === "chemeinsider" && !q && <Equipment />}
        {all && (
          <nav className="jump-links" aria-label="Jump to resources">
            {videos.length > 0 && <a href="#interviews">Interviews ↓</a>}
            {rows.length > 0 && <a href="#stories">Placement stories ↓</a>}
            {info.length > 0 && <a href="#guides">Equipment guides ↓</a>}
          </nav>
        )}
        {bar}
        {!rows.length && !videos.length && !info.length && (
          <p>No results. Try a different search.</p>
        )}
        {videos.length > 0 && (
          <>
            <div className="heading">
              <h2 id="interviews">
                Alumni interviews {collectionLabel(videos.length, curated)}
              </h2>
              {all && !q && !group && (
                <Link className="textlink" to="/achatwithchess">
                  All interviews →
                </Link>
              )}
            </div>
            <div className="tiles">
              {(curated ? videos.slice(0, 3) : videos).map((t) => (
                <Talk key={t.video} talk={t} />
              ))}
            </div>
          </>
        )}
        {rows.length > 0 && (
          <>
            <div className="heading">
              <h2 id="stories">
                Placement stories {collectionLabel(rows.length, curated)}
              </h2>
              {curated && (
                <Link className="textlink" to="/blogs">
                  All placement stories →
                </Link>
              )}
            </div>
            <div className="tiles story-list">
              {(curated ? rows.slice(0, 3) : rows).map((x) => (
                <Story key={x.name} story={x} />
              ))}
            </div>
          </>
        )}
        {info.length > 0 && (
          <>
            <div className="heading">
              <h2 id="guides">
                Infographics {collectionLabel(info.length, curated)}
              </h2>
              {curated && (
                <Link className="textlink" to="/chemeinsider">
                  All infographics →
                </Link>
              )}
            </div>
            <Posters items={curated ? info.slice(0, 3) : info} />
          </>
        )}
      </section>
    </>
  );
}
