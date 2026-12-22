import { readMinutes, experienceSections } from "./ArticleText";
import { EquipmentSymbol } from "./ProcessDiagram";
import Equipment from "./Equipment";
import { useState, useEffect, useRef } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import {
  Photo,
  Icon,
  Intro,
  Action,
  Tabs,
  useFilter,
  ResultStatus,
  slug,
  NotFound,
} from "./ui";
import { Posters } from "./Events";
import stories from "./data/stories.json";
import talks from "./data/talks.json";
import insider from "./data/insider.json";
// Interviews sometimes use shorter names than the written placement stories.
const aliases = new Map([
  ["Reliance Industries", "Reliance Industries Limited"],
  ["Hindustan Unilever", "Hindustan Unilever Limited"],
  ["Linde India", "Linde"],
]);
function companyKey(company) {
  return (aliases.get(company) || company).toUpperCase();
}
const guideSubjects = {
  "Fluid mechanics": ["insider1.jpg", "insider12.jpg"],
  "Heat transfer": ["insider7.jpg", "insider2.jpg", "insider11.jpg"],
  "Mass transfer": ["insider4.jpg", "insider3.jpg", "insider10.jpg"],
  "Separation processes": ["insider6.jpg", "insider8.jpg", "insider9.jpg"],
  "Process equipment": ["insider5.jpg"],
};
const guides = insider.map((item) => ({
  ...item,
  subject:
    Object.keys(guideSubjects).find((key) =>
      guideSubjects[key].includes(item.image),
    ) || "Process equipment",
}));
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
  const { pathname, search, state } = useLocation();
  const id = slug(story.name);
  const origin = pathname.toLowerCase().startsWith("/blogs/")
    ? state?.origin
    : { url: pathname + search, id };
  return (
    <Link
      className="card pad"
      id={"story-" + id}
      state={{ origin }}
      to={"/blogs/" + id}
    >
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
function ReadingProgress({ body }) {
  const line = useRef(null);
  useEffect(() => {
    let frame;
    function measure() {
      frame = null;
      const bounds = body.current?.getBoundingClientRect();
      if (!bounds || !line.current) return;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - bounds.top) / bounds.height),
      );
      line.current.style.transform = "scaleX(" + progress + ")";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [body]);
  return (
    <div className="reading-progress" aria-hidden="true">
      <div ref={line} />
    </div>
  );
}
function Article({ entry }) {
  const body = useRef(null);
  const [notice, notify] = useState("");
  const position = stories.indexOf(entry);
  const interviews = talks.filter(
    (t) => companyKey(t.company) === companyKey(entry.company),
  );
  const ownInterview = interviews.find((t) => t.guest === entry.name);
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        window.location.origin + window.location.pathname,
      );
      notify("Link copied");
    } catch {
      notify("Copy the address from your browser.");
    }
  }
  const origin = useLocation().state?.origin;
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
      <Link
        className="textlink"
        to={origin?.url || "/blogs"}
        state={{ story: origin?.id, episode: origin?.episode }}
      >
        <Icon name="arrow-left" />
        {origin?.url.toLowerCase().startsWith("/achatwithchess")
          ? "A Chat With ChESS"
          : origin?.url.toLowerCase().startsWith("/resources")
            ? "Student resources"
            : "Placement stories"}
      </Link>
      <div className="story-cover">
        <div className="story-number">
          <span>Placement story</span>
          <span>
            {String(position + 1).padStart(2, "0")} / {stories.length}
          </span>
        </div>
        <h1>
          {entry.name}’s placement experience at <span>{entry.company}</span>
        </h1>
        <p className="byline">
          By {entry.name} · {readMinutes(entry.body)} min read
        </p>
      </div>
      <div className="story-actions">
        <a className="textlink" href={entry.contact}>
          {entry.contact.startsWith("mailto") ? "Email author" : "LinkedIn"} ↗
        </a>
        <button type="button" onClick={copy}>
          Copy link
        </button>
        <span role="status">{notice}</span>
      </div>
      <ReadingProgress body={body} />
      {sections.length > 1 && (
        <nav className="jump-links" aria-label="Story sections">
          {sections.map(({ heading }) => (
            <a key={heading} href={"#" + slug(heading)}>
              {heading} ↓
            </a>
          ))}
        </nav>
      )}
      <div ref={body}>
        {sections.map(({ heading, paragraphs }) => (
          <section className="story-section" key={heading}>
            <h2 id={slug(heading)}>{heading}</h2>
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </section>
        ))}
      </div>
      {interviews.length > 0 && (
        <Link
          className="related-media"
          to={
            ownInterview
              ? "/achatwithchess?q=" + encodeURIComponent(ownInterview.guest)
              : "/achatwithchess?group=" +
                encodeURIComponent(companyKey(entry.company))
          }
        >
          <Icon name="play" />
          {ownInterview
            ? "Watch " + entry.name + "’s interview"
            : "Interviews about " + entry.company}{" "}
          ↗
        </Link>
      )}
      <Action
        to={"/resources?group=" + encodeURIComponent(companyKey(entry.company))}
      >
        Search related resources
      </Action>
      <nav className="story-turn" aria-label="Browse placement stories">
        {[-1, 1].map((step) => {
          const target = stories[position + step];
          return (
            target && (
              <Link
                key={step}
                state={{ origin }}
                to={"/blogs/" + slug(target.name)}
              >
                <small>{step < 0 ? "← Previous story" : "Next story →"}</small>
                <strong>{target.name}</strong>
                {target.company}
              </Link>
            )
          );
        })}
      </nav>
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
  const account = stories.find((s) => s.name === talk.guest);
  const sameCompany = stories.some(
    (s) => companyKey(s.company) === companyKey(talk.company),
  );
  const { pathname, search } = useLocation();
  const [watch, set] = useState(false);
  return (
    <article id={"episode-" + talk.episode} className="card" tabIndex={-1}>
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
        {account ? (
          <Link
            className="related-media"
            state={{
              origin: { url: pathname + search, episode: talk.episode },
            }}
            to={"/blogs/" + slug(account.name)}
          >
            Read {account.name}’s story ↗
          </Link>
        ) : (
          sameCompany && (
            <Link
              className="related-media"
              to={
                "/blogs?group=" + encodeURIComponent(companyKey(talk.company))
              }
            >
              Stories from {talk.company} ↗
            </Link>
          )
        )}
      </div>
    </article>
  );
}
export default function Resources({ page }) {
  const { slug: id } = useParams();
  const all = page === "resources",
    written = all || page === "blogs";
  const { state } = useLocation();
  const companies = all
    ? [...stories, ...talks]
    : written
      ? stories
      : page === "achatwithchess"
        ? talks
        : [];
  const { group, bar, matches, q } = useFilter(
    page === "chemeinsider"
      ? Object.keys(guideSubjects)
      : companies.map((x) => companyKey(x.company)).sort(),
    page === "achatwithchess"
      ? "Guest or company"
      : page === "chemeinsider"
        ? "Equipment or process"
        : "Company, name or topic",
    page === "chemeinsider" ? "subjects" : "companies",
  );
  useEffect(() => {
    if ((!state?.story && !state?.episode) || id) return;
    const card = document.getElementById(
      state.episode ? "episode-" + state.episode : "story-" + state.story,
    );
    card?.scrollIntoView({ block: "center" });
    card?.focus({ preventScroll: true });
  }, [state, id]);
  if (id) {
    const entry = stories.find((x) => slug(x.name) === id);
    return entry ? <Article key={id} entry={entry} /> : <NotFound />;
  }
  const curated = all && !q && !group;
  const rows = written
    ? stories.filter(
        (x) =>
          (!group || companyKey(x.company) === group) &&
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
                x.company && companyKey(x.company),
              ].join(" "),
            ) &&
            (!group || companyKey(x.company) === group),
        )
      : [];
  const info =
    (all && !group) || page === "chemeinsider"
      ? [...guides]
          .sort((a, b) => b.body.slice(-4) - a.body.slice(-4))
          .filter(
            (x) =>
              (!group || group === x.subject) &&
              matches([x.title, x.body, x.description, x.subject].join(" ")),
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
        {page === "chemeinsider" && !q && !group && <Equipment />}
        {all && (
          <nav className="jump-links" aria-label="Jump to resources">
            {[
              ["interviews", "Interviews", videos],
              ["stories", "Placement stories", rows],
              ["guides", "Equipment guides", info],
            ].map(([key, label, list]) =>
              list.length ? (
                <a key={key} href={"#" + key}>
                  {label} ↓
                </a>
              ) : (
                <span key={key} aria-disabled="true">
                  {label} (0)
                </span>
              ),
            )}
          </nav>
        )}
        {bar}
        {(q || group) && (
          <ResultStatus
            count={rows.length + videos.length + info.length}
            noun="resource"
          />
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
