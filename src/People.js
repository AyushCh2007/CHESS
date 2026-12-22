import { useState, useRef, useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Viewer,
  Intro,
  Tabs,
  Photo,
  Icon,
  useFilter,
  ResultStatus,
  slug,
  Action,
} from "./ui";
import members from "./data/member.json";
import alumni from "./data/alumni.json";
import faculty from "./data/faculty.json";
import stories from "./data/stories.json";
import talks from "./data/talks.json";
// Use the full frame when a pre-cropped thumbnail would cut off a face.
const portraits = {
  "Monish .jpeg": "50% 64%",
  "Sagnik.jpg": "50% 26%",
  "Shrestha.png": "50% 0%",
  "SN.jpg": "50% 50%",
  "ryt.jpg": "50% 0%",
  "pandey.jpg": "50% 0%",
  "samr.jpg": "50% 0%",
  "SSah.jpg": "50% 0%",
  "AJaiswal.jpg": "50% 0%",
  "AKrishna.jpg": "50% 7%",
  "Dkher.jpg": "50% 56%",
  "PMistri.jpg": "50% 40%",
  "BSana.jpg": "50% 12%",
  "ATiwari.jpeg": "50% 45%",
  "PDutta.jpg": "50% 52%",
  "RKumar.jpg": "50% 0%",
  "IMG_20251111_145449 - Vamsi Alla.jpg": "50% 0%",
  "IMG_20241215_112108 - Yoshitha Reddy.jpg": "50% 31%",
};
function Portrait({ person, alt = "" }) {
  const focal = portraits[person.image];
  return (
    <Photo
      file={focal ? person.image : person.thumbnail || person.image}
      style={{ objectPosition: person.focalPoint || focal || "50% 25%" }}
      alt={alt}
    />
  );
}
const byAuthor = new Map(stories.map((s) => [s.name, s]));
const byGuest = new Map(talks.map((t) => [t.guest, t]));
const leads = [
  "President",
  "Vice President",
  "General Secretary",
  "Event Head",
];
const facultyRank = (p) =>
  p.role.toLowerCase().includes("assistant professor")
    ? "Assistant Professor"
    : p.role.split(" · ")[0];
const personId = (p, page) =>
  slug(p.name) + (page === "alumni" ? "-" + p.group : "");
function AlumniWork({ person }) {
  const story = byAuthor.get(person.name),
    talk = byGuest.get(person.name);
  if (!story && !talk) return null;
  const remember = () =>
    window.history.replaceState(
      {
        ...window.history.state,
        usr: {
          ...window.history.state?.usr,
          returnTo: personId(person, "alumni"),
        },
      },
      "",
    );
  return (
    <div className="alumni-work">
      {story && (
        <Link
          className="textlink"
          onClick={remember}
          to={"/blogs/" + slug(person.name)}
        >
          <span>Placement story ↗</span>
          {story.company}
        </Link>
      )}
      {talk && (
        <Link
          className="textlink"
          onClick={remember}
          to={"/achatwithchess?q=" + encodeURIComponent(talk.guest)}
        >
          <span>Interview ↗</span>
          {talk.company}
        </Link>
      )}
    </div>
  );
}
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
  const isFaculty = page === "faculty";
  const isAlumni = page === "alumni";
  const { bar, group, matches, q } = useFilter(
    isFaculty ? faculty.map(facultyRank) : groups,
    page === "alumni" ? "Name, role or company" : "Name or role",
    isFaculty ? "designations" : "batches",
  );
  const results = people.filter(
    (p) =>
      (!group || (isFaculty ? facultyRank(p) : p.group) === group) &&
      matches(
        [
          p.name,
          p.role,
          p.group,
          p.company,
          isAlumni ? byAuthor.get(p.name)?.company : "",
          isAlumni ? byGuest.get(p.name)?.company : "",
        ].join(" "),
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
        {isAlumni && (
          <div className="alumni-band">
            <strong>
              {alumni.length} alumni · {groups.length} batches
            </strong>
            <Link to="/contact?topic=Mentorship#message">
              Offer mentorship ↗
            </Link>
            <Link to="/contact?topic=Correction#message">
              Update a profile ↗
            </Link>
          </div>
        )}
        <div className="directory-tools">{bar}</div>
        {page === "faculty" && (
          <p className="faculty-source">
            <a
              className="textlink"
              href="https://nitdgp.ac.in/department/chemical-engineering/faculty-4"
            >
              Official faculty directory ↗
            </a>
            Directory checked 22 December 2026
          </p>
        )}
        {page === "member" && !q && !group && (
          <nav className="lead-list" aria-label="Committee leads">
            {members
              .filter((p) => leads.includes(p.role))
              .map((p) => (
                <a key={p.name} href={"#person-" + slug(p.name)}>
                  <Portrait person={p} />
                  <small>{p.role}</small>
                  <strong>{p.name} ↘</strong>
                </a>
              ))}
          </nav>
        )}
        {(q || group) && <ResultStatus count={results.length} />}
        {groups.map((g) => {
          const rows = results.filter((p) => p.group === g);
          const collapsible = page === "alumni" && !q && !group;
          const returning = rows.some(
            (p) => personId(p, page) === saved.state?.returnTo,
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
                      id={"person-" + personId(p, page)}
                      data-person={personId(p, page)}
                      key={p.name}
                      className={
                        page === "member"
                          ? "card team-id"
                          : isFaculty
                            ? "card faculty-id"
                            : "card alumni-id"
                      }
                    >
                      {page === "member" && (
                        <div className="id-head">
                          <span>
                            {leads.includes(p.role) ? "ChESS · Lead" : "ChESS"}
                          </span>{" "}
                          2026–27
                        </div>
                      )}
                      <button
                        className="print portrait"
                        aria-label={"View portrait of " + p.name}
                        onClick={() => select(results.indexOf(p))}
                      >
                        <Portrait person={p} alt={p.name} />
                        <span className="expand">
                          <Icon name="expand" size={16} />
                        </span>
                      </button>
                      <div className="pad">
                        <h3>{p.name}</h3>
                        <p className="profile-role">{p.role}</p>
                        {page === "member" && (
                          <div className="id-foot">
                            <span>Chemical Engineering</span>
                            {p.group.startsWith("2")
                              ? "Class of " + p.group
                              : p.group}
                          </div>
                        )}
                        {isAlumni && <AlumniWork person={p} />}
                        {p.company && <p>{p.company}</p>}
                        {p.profile && <a href={p.profile}>Profile ↗</a>}
                        {p.email && (
                          <details>
                            <summary>Contact details</summary>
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
