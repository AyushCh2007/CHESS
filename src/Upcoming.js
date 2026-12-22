import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import updates from "./data/updates.json";
import { Action, Icon } from "./ui";
export const instant = (s) => Date.parse(s + "+05:30");
export function recruitmentOpen() {
  const { apply, deadline } = updates.recruitment;
  return Boolean(apply && (!deadline || instant(deadline) > Date.now()));
}
const format = (s) =>
  new Date(instant(s)).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }) + " IST";
function calendar(e) {
  const stamp = (s) =>
    new Date(s).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const dates = stamp(instant(e.start)) + "/" + stamp(instant(e.end));
  return (
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({
      action: "TEMPLATE",
      text: e.title,
      location: e.venue,
      details: e.details,
      dates,
    })
  );
}
export function Upcoming({
  featured = false,
  festival = false,
  past = false,
  records = updates.events,
  preview = false,
}) {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    if (!records.length) return;
    const t = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(t);
  }, [records.length]);
  const events = records
    .filter(
      (e) =>
        (past ? instant(e.end) <= now : instant(e.end) > now) &&
        (!festival || /chemkriti/i.test(e.title)),
    )
    .sort((a, b) => (instant(a.start) - instant(b.start)) * (past ? -1 : 1));
  if (!events.length)
    return featured || past || festival ? null : (
      <div className="schedule-note">
        <span>No dates announced yet</span>
        {!preview && (
          <Link className="textlink" to="/contact#updates">
            Get updates →
          </Link>
        )}
      </div>
    );
  return events.slice(0, featured ? 1 : undefined).map((e) => {
    const seconds = Math.floor((instant(e.start) - now) / 1000);
    return (
      <article className="card pad upcoming" key={e.title + e.start}>
        <small>
          <Icon name="calendar-days" />{" "}
          {past ? "Past event" : seconds <= 0 ? "Happening now" : "Upcoming"} ·{" "}
          {format(e.start)} – {format(e.end)}
        </small>
        <h3>{e.title}</h3>
        <p>{e.details}</p>
        <p>
          {e.venue} · {e.eligibility}
        </p>
        {e.coordinator && <p>Coordinator · {e.coordinator}</p>}
        {e.sponsors && <p>Supported by {e.sponsors}</p>}
        {past && e.results && <Action to={e.results}>Results</Action>}
        {!past && e.rules && (
          <a className="textlink" href={e.rules}>
            Rules and guidelines ↗
          </a>
        )}
        {!past && (
          <>
            {/chemkriti/i.test(e.title) && seconds > 0 && (
              <strong>
                {Math.floor(seconds / 86400)}d {Math.floor(seconds / 3600) % 24}
                h {Math.floor(seconds / 60) % 60}m {seconds % 60}s until
                ChemKriti
              </strong>
            )}
            <p>
              {e.deadline
                ? instant(e.deadline) > now
                  ? "Register by " + format(e.deadline)
                  : "Registration closed"
                : ""}
            </p>
            {!preview && (
              <div className="actions">
                {e.url && (!e.deadline || instant(e.deadline) > now) && (
                  <Action to={e.url} icon="arrow-up-right">
                    Register
                  </Action>
                )}
                <Action
                  to={calendar(e)}
                  className="secondary"
                  icon="calendar-plus"
                >
                  Add to calendar
                </Action>
              </div>
            )}
          </>
        )}
      </article>
    );
  });
}
