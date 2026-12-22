import { useState, useRef, useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Viewer,
  Intro,
  Tabs,
  Photo,
  Icon,
  useFilter,
  slug,
  Action,
} from "./ui";
import members from "./data/member.json";
import alumni from "./data/alumni.json";
import faculty from "./data/faculty.json";
import stories from "./data/stories.json";
const sections = {
  "/member": "Our team",
  "/faculty": "Faculty",
  "/alumni": "Alumni",
};
export default function People({ page }) {
  const [index, select] = useState(null);
  const [expanded, setExpanded] = useState({});
  const directory = useRef(null);
  const saved = useLocation();
  useLayoutEffect(() => {
    const anchor = saved.state?.returnTo;
    if (anchor)
      directory.current
        ?.querySelector('[data-person="' + anchor + '"]')
        ?.scrollIntoView({ block: "center" });
  }, [saved.key, saved.state]);
  const people = {
    member: [...members].sort((a, b) => a.group.localeCompare(b.group)),
    faculty,
    alumni: [...alumni].sort((a, b) => b.group - a.group),
  }[page];
  const groups = [...new Set(people.map((p) => p.group))];
  const { bar, group, matches, q } = useFilter(
    groups,
    page === "alumni" ? "Search name, role or company" : "Search name or role",
  );
  const story = (p) =>
    page === "alumni" && stories.find((x) => slug(x.name) === slug(p.name));
  const results = people.filter(
    (p) =>
      (!group || p.group === group) &&
      matches(
        [p.name, p.role, p.group, p.company, story(p)?.company].join(" "),
      ),
  );
  return (
    <>
      <Intro
        label={page === "member" ? "Committee 2026–27" : "People"}
        title={sections["/" + page]}
      >
        {page === "member"
          ? "Meet the students who organise events, run teams and lead the society."
          : page === "faculty"
            ? "Department of Chemical Engineering, NIT Durgapur."
            : "Find former committee members by graduating class and explore their placement stories."}
      </Intro>
      <section className="wrap section" ref={directory}>
        <Tabs items={sections} active={"/" + page} />
        <div className="directory-tools">{bar}</div>
        {page === "faculty" && (
          <p>
            <a
              className="textlink"
              href="https://nitdgp.ac.in/department/chemical-engineering/faculty-4"
            >
              Official faculty directory ↗
            </a>
            <br />
            Directory checked 22 December 2026
          </p>
        )}
        {page === "member" && !q && !group && (
          <nav className="lead-list" aria-label="Committee leads">
            {members
              .filter((p) =>
                [
                  "President",
                  "Vice President",
                  "General Secretary",
                  "Event Head",
                ].includes(p.role),
              )
              .map((p) => (
                <a key={p.name} href={"#person-" + slug(p.name)}>
                  <small>{p.role}</small>
                  <strong>{p.name} ↘</strong>
                </a>
              ))}
          </nav>
        )}
        {!results.length && (
          <p>No matching people. Try a different name or batch.</p>
        )}
        {groups.map((g) => {
          const rows = results.filter((p) => p.group === g);
          const collapsible = page === "alumni" && !q && !group;
          const returning = rows.some(
            (p) => slug(p.name) === saved.state?.returnTo,
          );
          const visible =
            !collapsible || (expanded[g] ?? (g === groups[0] || returning));
          return rows.length ? (
            <div
              key={g || "faculty"}
              className={page === "faculty" ? "batch faculty-list" : "batch"}
            >
              {collapsible ? (
                <h2 className="batch-heading">
                  <button
                    aria-expanded={visible}
                    onClick={() => setExpanded({ ...expanded, [g]: !visible })}
                  >
                    Batch of {g}
                    <span>
                      {rows.length} {rows.length === 1 ? "member" : "members"}
                    </span>
                    <b aria-hidden="true">{visible ? "−" : "+"}</b>
                  </button>
                </h2>
              ) : (
                g && (
                  <h2>
                    {g.startsWith("2")
                      ? (page === "member" ? "B.Tech · " : "") + "Batch of " + g
                      : g}
                  </h2>
                )
              )}
              {visible && (
                <div className="portraits">
                  {rows.map((p) => (
                    <article
                      id={"person-" + slug(p.name)}
                      data-person={slug(p.name)}
                      key={p.name}
                      className={page === "member" ? "card team-id" : "card"}
                    >
                      {page === "member" && (
                        <div className="id-head">
                          <span>ChESS</span> 2026–27
                        </div>
                      )}
                      <button
                        className="print portrait"
                        aria-label={"View portrait of " + p.name}
                        onClick={() => select(results.indexOf(p))}
                      >
                        <Photo
                          style={{ objectPosition: p.focalPoint || "50% 25%" }}
                          file={p.thumbnail || p.image}
                          alt={p.name}
                        />
                        <span className="expand">
                          <Icon name="expand" size={16} />
                        </span>
                      </button>
                      <div className="pad">
                        <h3>{p.name}</h3>
                        <p>{p.role}</p>
                        {page === "member" && (
                          <div className="id-foot">
                            <span>Chemical Engineering</span>
                            {p.group.startsWith("2")
                              ? "Class of " + p.group
                              : p.group}
                          </div>
                        )}
                        {story(p) && (
                          <Link
                            className="textlink"
                            onClick={() =>
                              window.history.replaceState(
                                {
                                  ...window.history.state,
                                  usr: {
                                    ...window.history.state?.usr,
                                    returnTo: slug(p.name),
                                  },
                                },
                                "",
                              )
                            }
                            to={"/blogs/" + slug(p.name)}
                          >
                            {story(p).company}{" "}
                            <Icon name="arrow-up-right" size={15} />
                          </Link>
                        )}
                        {p.company && <p>{p.company}</p>}
                        {p.profile && <a href={p.profile}>Profile ↗</a>}
                        {p.email && (
                          <details>
                            <summary>Contact</summary>
                            <a href={"mailto:" + p.email}>{p.email}</a>
                            <a href={"tel:" + p.phone}>{p.phone}</a>
                          </details>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ) : null;
        })}
        {index !== null && results[index] && (
          <Viewer
            items={results.map((p) => [p.image, p.name])}
            index={index}
            onSelect={select}
            onClose={() => select(null)}
          />
        )}
        {page === "alumni" && (
          <Action to="/contact?topic=Mentorship">Offer mentorship</Action>
        )}
      </section>
    </>
  );
}
