import { useState } from "react";
import { Action, Intro } from "./ui";
import updates from "./data/updates.json";
import { instant, Upcoming } from "./Upcoming";
const fields = {
  title: "Title",
  details: "Description",
  start: "Start (IST)",
  end: "End (IST)",
  venue: "Venue",
  eligibility: "Eligibility",
  deadline: "Registration deadline (IST)",
  url: "Registration URL",
  coordinator: "Coordinator",
  rules: "Rules URL",
  sponsors: "Sponsors",
  results: "Results URL",
};
export default function Editor() {
  const [data, set] = useState(
    () =>
      JSON.parse(localStorage.getItem("committeeDraft") || "null") || updates,
  );
  const [status, info] = useState(() =>
    localStorage.getItem("committeeDraft") ? "Draft saved on this device." : "",
  );
  function change(values) {
    const updated = { ...data, ...values };
    set(updated);
    localStorage.setItem("committeeDraft", JSON.stringify(updated));
    info("Draft saved on this device.");
  }
  function exportFile(e) {
    e.preventDefault();
    const keys = data.events.map(
      (e) => e.title.trim().toLowerCase() + "|" + e.start,
    );
    if (new Set(keys).size !== keys.length)
      return info("An event with the same title and start time appears twice.");
    if (
      data.recruitment.apply &&
      instant(data.recruitment.deadline) <= Date.now()
    )
      return info("Remove the expired application URL or update its deadline.");
    if (
      data.events.some((e) => e.url && (!e.coordinator?.trim() || !e.deadline))
    )
      return info("Add a coordinator and deadline for each registration form.");
    if (
      data.events.some(
        (x) =>
          instant(x.end) <= instant(x.start) ||
          instant(x.deadline) > instant(x.end),
      )
    )
      return info("Check the order of the event times.");
    const a = document.createElement("a");
    a.download = "updates.json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    a.click();
    URL.revokeObjectURL(a.href);
    info("Exported for review. The website has not changed.");
  }
  function field(key, label, record, update, required = false) {
    let type =
      key === "reviewed"
        ? "date"
        : ["start", "end", "deadline"].includes(key)
          ? "datetime-local"
          : ["url", "rules", "results", "apply"].includes(key)
            ? "url"
            : "text";
    return (
      <label key={key}>
        {label}
        <input
          type={type}
          pattern={type === "url" ? "https://.+" : undefined}
          value={record[key] || ""}
          required={required}
          onChange={(e) => update({ ...record, [key]: e.target.value })}
        />
      </label>
    );
  }
  return (
    <>
      <Intro label="Committee tools" title="Update planner">
        Draft changes locally. To publish, review the exported file, replace
        src/data/updates.json and rebuild.
      </Intro>
      <form id="editing" onSubmit={exportFile} className="wrap article section">
        <a className="textlink" href="#preview">
          Jump to preview ↓
        </a>
        {field("announcement", "Announcement", data, change)}
        {field("reviewed", "Last committee review", data, change)}
        <h2>Recruitment</h2>
        {Object.entries({
          details: "Eligibility and process",
          apply: "Application URL",
          deadline: "Deadline (IST)",
        }).map(([key, label]) =>
          field(key, label, data.recruitment, (v) =>
            change({ recruitment: v }),
          ),
        )}
        <h2>Events</h2>
        {data.events.map((x, i) => (
          <div className="card pad" key={i}>
            {Object.entries(fields).map(([key, label]) =>
              field(
                key,
                label,
                x,
                (v) =>
                  change({
                    events: data.events.map((a, j) => (j === i ? v : a)),
                  }),
                ![
                  "deadline",
                  "url",
                  "coordinator",
                  "rules",
                  "sponsors",
                  "results",
                ].includes(key),
              ),
            )}
            <button
              type="button"
              className="textlink"
              onClick={() =>
                change({ events: data.events.filter((a, j) => j !== i) })
              }
            >
              Remove event
            </button>
          </div>
        ))}
        <div className="actions">
          <Action
            className="secondary"
            type="button"
            icon="plus"
            onClick={() => change({ events: [...data.events, {}] })}
          >
            Add event
          </Action>
          <Action icon="download">Export updates</Action>
        </div>
        <p role="status">{status}</p>
        <section id="preview" className="draft-preview">
          <a className="textlink" href="#editing">
            Back to editing ↑
          </a>
          <h2>Publication preview</h2>
          {data.announcement && <p>{data.announcement}</p>}
          {data.recruitment.details && <p>{data.recruitment.details}</p>}
          <Upcoming
            preview
            records={data.events.filter(
              (e) => e.title && instant(e.start) && instant(e.end),
            )}
          />
          <Upcoming
            preview
            past
            records={data.events.filter(
              (e) => e.title && instant(e.start) && instant(e.end),
            )}
          />
          {data.reviewed && <small>Last reviewed {data.reviewed}</small>}
        </section>
      </form>
    </>
  );
}
