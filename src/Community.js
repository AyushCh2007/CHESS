import { Timeline } from "./Festival";
import { gallery, media } from "./ui";
import { EquipmentSymbol } from "./ProcessDiagram";
import contactTopics from "./data/contactTopics.json";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  Action,
  Heading,
  Intro,
  Icon,
  Photo,
  Gallery,
  email,
  socials,
} from "./ui";
import Membership from "./Membership";
import { Stats } from "./Home";
import { instant, recruitmentOpen } from "./Upcoming";
import updates from "./data/updates.json";
import video from "./assets/Logovid.mp4";
const { recruitment } = updates;
const captions = [
  "ChemKriti 2022 inauguration · Music on stage",
  "ChemKriti 2022 ceremony · Opening remarks",
  "Lighting the inaugural lamp",
  "Department freshers’ meet · On stage",
  "Teachers’ Day · Department gathering",
  "An evening on campus · After sunset",
  "Student celebrations · A group portrait",
  "ChESS gathering · Catching up indoors",
  "The ChESS team · Campus group photo",
  "Inside a ChESS session · Lecture hall",
];
const album = [8, 9, 4, 5, 3, 0, 6, 7, 1, 2].map((index, i) => [
  gallery[index][0],
  captions[i],
]);
function About() {
  return (
    <>
      <Intro label="NIT Durgapur" title="About ChESS">
        Chemical Engineering Students’ Society
      </Intro>
      <section className="wrap section split">
        <div>
          <h2 id="founding">Student-led since 2020</h2>
          <p>
            ChESS is an independent society run by Chemical Engineering students
            at NIT Durgapur. We bring students, faculty and alumni together
            through academic and social programmes throughout the year, from
            career conversations to student competitions.
          </p>
          <Action to="/member">View our team</Action>
        </div>
        <Photo responsive file="Group-Photo.jpeg" alt="ChESS team" />
      </section>
      <div className="wrap section compact">
        <Heading title="Society milestones" />
        <Timeline />
      </div>
      <Stats />
      <section className="wrap section split">
        <div>
          <h2>Why join ChESS?</h2>
          {[
            [
              "Webinars",
              "Hear industry experts explain developments in chemical engineering.",
            ],
            [
              "Strategic thinking",
              "Solve practical problems through workshops and collaborative projects.",
            ],
            [
              "Teamwork",
              "Meet other students and build professional connections through regular meetings.",
            ],
            [
              "Courses",
              "Develop technical skills through specialised courses and training programmes.",
            ],
          ].map(([title, desc], i) => (
            <div
              className="benefit"
              key={title}
              id={title === "Courses" ? "courses" : undefined}
            >
              <EquipmentSymbol index={i} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <Photo
          file="Piccc.png"
          alt="Illustration of students working together"
        />
      </section>
      <section className="tint department-note">
        <div className="wrap section">
          <Heading
            label="Department archive · Undated message"
            title="A message from Dr. Parimal Pal"
          />
          <blockquote>
            “Chemical Engineering Students' Society is dedicated to developing
            professional and personal skills of students through a variety of
            events and activities for overall development. We prepare and guide
            students for competitive exams and interviews, blending real-world
            problems in the curriculum taught by industry experts. Our focus is
            to effectively train chemical engineers who can serve society
            competently, collaboratively and ethically.”
          </blockquote>
          <div className="author">
            <Photo file="PP.jpg" alt="" />
            <div>
              Dr. Parimal Pal
              <p>Professor (HAG), Department of Chemical Engineering</p>
            </div>
          </div>
        </div>
      </section>
      <Membership />
    </>
  );
}
function Form({ topic: initial, choose = false }) {
  const [topic, setTopic] = useState(initial);
  const [status, set] = useState("");
  const signup = topic === "Newsletter";
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    set("Saving…");
    try {
      let res = await fetch("/api/inbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, topic }),
      });
      if (!res.ok || !(await res.json()).saved) throw Error();
      form.reset();
      set(
        signup
          ? "Your request for email updates has been saved."
          : "Your message has been saved in the ChESS inbox.",
      );
    } catch {
      set("Could not save. Please email " + email + " directly.");
    }
  }
  return (
    <form className="card pad" onSubmit={submit}>
      <h3>
        {signup
          ? "Email updates"
          : topic === "Contact"
            ? "Send a message"
            : contactTopics[topic]}
      </h3>
      {choose && (
        <label>
          Enquiry topic
          <select
            value={topic}
            disabled={status === "Saving…"}
            onChange={(e) => {
              setTopic(e.target.value);
              set("");
            }}
          >
            {Object.entries(contactTopics).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      )}
      {!signup && (
        <label>
          Your name
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
      )}
      <label>
        Email address
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      {!signup && (
        <label>
          Message
          <textarea
            name="message"
            rows={4}
            maxLength={2500}
            required
            placeholder={
              topic === "Recruitment"
                ? "Tell us your programme, year and interests."
                : topic === "Correction"
                  ? "Include the name, batch and details to correct."
                  : topic === "Collaboration"
                    ? "Tell us about your organisation and idea."
                    : topic === "Mentorship"
                      ? "What would you like to share with students?"
                      : ""
            }
          />
        </label>
      )}
      <p>
        {signup
          ? "Request ChESS event and recruitment news. Email us to unsubscribe."
          : "The student committee receives your name, email and message in the ChESS inbox. Please leave out sensitive details."}
      </p>
      <Action disabled={status === "Saving…"} icon="send">
        {signup
          ? "Request updates"
          : topic === "Recruitment"
            ? "Send membership enquiry"
            : "Send message"}
      </Action>
      <p className="form-feedback" role="status">
        {status}
      </p>
    </form>
  );
}
export default function Community({ page }) {
  const { search, hash } = useLocation();
  const requested = new URLSearchParams(search).get("topic");
  const topic = Object.hasOwn(contactTopics, requested) ? requested : "Contact";
  useEffect(() => {
    if (
      [
        "#updates",
        "#message",
        "#courses",
        "#intake",
        "#celebrations",
        "#student-life",
        "#video",
        "#founding",
      ].includes(hash)
    )
      document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  if (page === "about") return <About />;
  if (page === "gallery")
    return (
      <>
        <Intro title="Life at ChESS" label="Gallery">
          Campus evenings, department celebrations and shared milestones.
        </Intro>
        <section className="wrap section album">
          <nav className="jump-links" aria-label="Gallery albums">
            <a href="#celebrations">Celebrations ↓</a>
            <a href="#student-life">Student life ↓</a>
            <a href="#video">Video ↓</a>
          </nav>
          <div id="celebrations">
            <Heading
              label="Album 01 · 5 photos"
              title="Department celebrations"
              to="/chemkriti2022"
              link="ChemKriti 2022"
            />
          </div>
          <Gallery items={album.slice(0, 5)} album={album} />
          <div id="student-life">
            <Heading
              label="Album 02 · 5 photos"
              title="Student life"
              to="/member"
              link="Meet the team"
            />
          </div>
          <Gallery items={album.slice(5)} album={album} />
          <div id="video">
            <Heading title="ChESS introduction" />
          </div>
          <p>
            <a
              className="textlink"
              href="https://www.youtube.com/watch?v=YxHAG6oSfsw"
            >
              Watch the society video on YouTube ↗
            </a>
          </p>
          <video
            controls
            playsInline
            preload="none"
            aria-label="Animated ChESS emblem"
            poster={media("LOGO.png")}
            src={video}
          />
        </section>
      </>
    );
  const open = recruitmentOpen();
  if (page === "join")
    return (
      <>
        <Membership page />
        <section id="intake" className="wrap section compact split top">
          <div>
            <Heading label="Student membership" title="How to join" />
            <p>
              {recruitment.details ||
                "For the next intake, send your programme, year and interests to the student committee. You can also follow the society on Instagram."}
            </p>
            {open ? (
              <>
                {recruitment.deadline && (
                  <p>
                    Apply by{" "}
                    {new Date(instant(recruitment.deadline)).toLocaleString(
                      "en-IN",
                      { timeZone: "Asia/Kolkata" },
                    )}{" "}
                    IST
                  </p>
                )}
                <Action to={recruitment.apply}>Apply now</Action>
              </>
            ) : (
              <Action to="/contact#updates">Get recruitment updates</Action>
            )}
            <details>
              <summary>What can I work on?</summary>
              <p>
                Explore technical events, design, editorial work, publicity,
                logistics and sponsorship with the student committee.
              </p>
            </details>
            <details>
              <summary>How does selection work?</summary>
              <p>
                Ask the committee about the current selection stages, weekly
                commitments and deadlines before applying. An enquiry does not
                count as an application.
              </p>
            </details>
            <details>
              <summary>Can alumni take part?</summary>
              <p>
                Share a placement experience, offer a mentoring session or
                propose an industry talk.
              </p>
              <Action to="/contact?topic=Mentorship">Offer mentorship</Action>
            </details>
          </div>
          <Form topic="Recruitment" />
        </section>
      </>
    );
  return (
    <>
      <Intro label="NIT Durgapur" title="Contact ChESS">
        Ask a question, propose a collaboration or request a profile correction.
      </Intro>
      <nav
        className="wrap jump-links contact-links"
        aria-label="Contact options"
      >
        <a href="#message">Send a message ↓</a>
        <a href="#updates">Get event updates ↓</a>
      </nav>
      <section className="wrap section split top contact-layout">
        <div className="contact-address">
          <EquipmentSymbol index={2} />
          <h2>Get in touch</h2>
          <p>
            <Icon name="map-pin" /> Department of Chemical Engineering
            <br />
            National Institute of Technology Durgapur
            <br />
            West Bengal, India
          </p>
          <a className="textlink" href={"mailto:" + email}>
            <Icon name="mail" />
            {email}
          </a>
          <div className="actions">
            {Object.entries(socials).map(([name, url]) => (
              <a className="textlink" key={name} href={url}>
                {name} ↗
              </a>
            ))}
          </div>
        </div>
        <div id="message">
          <Form key={topic} topic={topic} choose />
        </div>
      </section>
      <section id="updates" className="wrap section compact">
        <Form topic="Newsletter" />
      </section>
    </>
  );
}
