import { PageMotion } from "./Motion";
import pages from "./data/pages.json";
import {
  lazy,
  Suspense,
  useLayoutEffect,
  useEffect,
  useState,
  useRef,
} from "react";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { Icon, Action, Photo, email, socials, NotFound } from "./ui";
import Home from "./Home";
import { recruitmentOpen } from "./Upcoming";
import updates from "./data/updates.json";
import "./App.css";
import "./Motion.css";
import "./Engineering.css";
import "./Showcase.css";
import "./Plant.css";
import "./Finishing.css";
import "./Navigation.css";
import "./CommunityDesign.css";
import PlantNavigation from "./PlantNavigation";
const People = lazy(() => import("./People"));
const Events = lazy(() => import("./Events"));
const Resources = lazy(() => import("./Resources"));
const Community = lazy(() => import("./Community"));
const Editor = lazy(() => import("./Editor"));
const menu = [
  ["Home", "/"],
  ["About", "/about"],
  [
    "Events",
    "/events",
    {
      "All events": "/events",
      ChemKriti: "/chemkriti",
      "More events": "/more",
    },
  ],
  [
    "Resources",
    "/resources",
    {
      "Resource library": "/resources",
      "Placement stories": "/blogs",
      "A Chat With ChESS": "/achatwithchess",
      "Chem-E-Insider": "/chemeinsider",
    },
  ],
  [
    "People",
    "/member",
    { Team: "/member", Faculty: "/faculty", Alumni: "/alumni" },
  ],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];
function Brand() {
  return (
    <Link className="brand" to="/" aria-label="ChESS home">
      <Photo priority file="LOGO.png" />
      <span>
        ChESS<small>NIT Durgapur</small>
      </span>
    </Link>
  );
}
function Header({ path }) {
  const [mobile, toggle] = useState(false),
    [open, set] = useState(""),
    [dark, theme] = useState(() => localStorage.getItem("theme") === "dark");
  const header = useRef(),
    hamburger = useRef();
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  function close() {
    toggle(false);
    set("");
  }
  useEffect(() => {
    if (mobile)
      header.current
        .querySelector(".mainnav .navitem")
        ?.focus({ preventScroll: true });
  }, [mobile]);
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 1000px)");
    narrow.addEventListener("change", close);
    function outside(e) {
      if (!header.current.contains(e.target)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      narrow.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      ref={header}
      onClick={(e) => {
        if (e.target.closest("a")) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) {
            header.current
              .querySelector("[aria-expanded=true].navitem")
              ?.focus();
            set("");
          } else if (mobile) {
            close();
            hamburger.current.focus();
          }
        }
      }}
    >
      <div className="wrap navbar">
        <Brand />
        <nav
          id="primary"
          onBlur={(e) => {
            if (
              !e.currentTarget.contains(e.relatedTarget) &&
              e.relatedTarget &&
              e.relatedTarget !== hamburger.current
            )
              close();
          }}
          className={mobile ? "mainnav mobile" : "mainnav"}
          aria-label="Main navigation"
        >
          {menu.map(([name, url, sub]) => {
            let current =
              path === url ||
              Object.values(sub || {}).includes(path) ||
              (name === "Events" && path.startsWith("/chemkriti")) ||
              (name === "Resources" && path.startsWith("/blogs/"));
            return sub ? (
              <div
                key={url}
                className="dropdown"
                onKeyDown={(e) => {
                  if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
                  e.preventDefault();
                  const group = e.currentTarget;
                  const step = e.key === "ArrowDown" ? 1 : -1;
                  set(name);
                  requestAnimationFrame(() => {
                    const links = Array.from(group.querySelectorAll(".sub a"));
                    const current = links.indexOf(document.activeElement);
                    const index =
                      current === -1
                        ? step === 1
                          ? 0
                          : links.length - 1
                        : (current + step + links.length) % links.length;
                    links[index]?.focus();
                  });
                }}
              >
                <button
                  className={"navitem " + (current ? "current" : "")}
                  aria-expanded={open === name}
                  aria-controls={open === name ? "submenu-" + name : undefined}
                  onClick={() => set(open === name ? "" : name)}
                >
                  {name}
                  <Icon name="chevron-down" size={15} />
                </button>
                {open === name && (
                  <div className="sub" id={"submenu-" + name}>
                    {Object.entries(sub).map(([label, to]) => (
                      <Link
                        key={to}
                        to={to}
                        aria-current={path === to ? "page" : undefined}
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                className={"navitem " + (current ? "current" : "")}
                key={url}
                aria-current={current ? "page" : undefined}
                to={url}
              >
                {name}
              </Link>
            );
          })}
          <div className="menu-socials">
            {Object.entries(socials).map(([name, url]) => (
              <a key={url} href={url}>
                {name} ↗
              </a>
            ))}
          </div>
        </nav>
        <div className="tools">
          <BackToTop />
          <button
            className="round theme"
            aria-label={dark ? "Light mode" : "Dark mode"}
            onClick={() => theme(!dark)}
          >
            <Icon name={dark ? "sun" : "moon"} size={19} />
          </button>
          <Action to="/join" icon="arrow-up-right">
            <span className="join-wide">
              {recruitmentOpen() ? "Apply to ChESS" : "Membership"}
            </span>
            <span className="join-short">
              {recruitmentOpen() ? "Apply" : "Join"}
            </span>
          </Action>
          <button
            className="round hamburger"
            ref={hamburger}
            aria-label="Toggle menu"
            aria-controls="primary"
            aria-expanded={mobile}
            onClick={() => {
              toggle(!mobile);
              set("");
            }}
          >
            <Icon name={mobile ? "x" : "menu"} />
          </button>
        </div>
      </div>
      {path === "/" && <PlantNavigation />}
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Brand />
            <p>
              Chemical Engineering Students’ Society
              <br />
              National Institute of Technology Durgapur
              <br />
              West Bengal, India
            </p>
          </div>
          {Object.entries({
            Explore: {
              About: "/about",
              Events: "/events",
              Gallery: "/gallery",
              Resources: "/resources",
            },
            Community: {
              Team: "/member",
              Alumni: "/alumni",
              Faculty: "/faculty",
              [recruitmentOpen() ? "Apply to ChESS" : "Membership"]: "/join",
            },
          }).map(([t, list]) => (
            <div key={t}>
              <h3>{t}</h3>
              {Object.entries(list).map(([label, url]) => (
                <Link key={label} to={url}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
          <div>
            <h3>Get in touch</h3>
            <a href={"mailto:" + email}>{email}</a>
            {Object.entries(socials).map(([name, url]) => (
              <a key={url} href={url}>
                {name} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="copy">
          © {new Date().getFullYear()} ChESS, NIT Durgapur{" "}
          <Link to="/contact">Contact & updates</Link>
        </div>
      </div>
    </footer>
  );
}
function BackToTop() {
  const [visible, show] = useState(false);
  useEffect(() => {
    function check() {
      show(window.scrollY > window.innerHeight);
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return (
    visible && (
      <button
        className="back-top"
        aria-label="Back to top"
        title="Back to top"
        onClick={() => {
          document
            .querySelector("header .brand")
            ?.focus({ preventScroll: true });
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          });
        }}
      >
        <Icon name="arrow-left" size={22} />
      </button>
    )
  );
}
function Site() {
  const navigationType = useNavigationType();
  const previousPath = useRef();
  const { pathname } = useLocation(),
    path = pathname.toLowerCase().replace(/\/$/, "") || "/",
    section = path.split("/")[1] || "home";
  useLayoutEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    if (navigationType !== "POP") window.scrollTo(0, 0);
    document.title =
      (pages[section]?.[0] ||
        (/chemkriti\d+/.test(section)
          ? "ChemKriti " + section.slice(-4)
          : "Page not found")) + " | ChESS NIT Durgapur";
    const description = pages[section]?.[1] || pages.events[1];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [path, section, navigationType]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      {updates.announcement && (
        <div className="notice">{updates.announcement}</div>
      )}
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <p className="wrap section route-loading" role="status">
              <span className="loading-dial" aria-hidden="true" /> Loading{" "}
              {pages[section]?.[0] || "page"}…
            </p>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            {["member", "faculty", "alumni"].map((k) => (
              <Route key={k} path={k} element={<People key={k} page={k} />} />
            ))}
            {[
              "events",
              "more",
              "chemkriti",
              "chemkriti2025",
              "chemkriti2022",
              "chemkriti2021",
            ].map((k) => (
              <Route key={k} path={k} element={<Events key={k} page={k} />} />
            ))}
            {[
              "resources",
              "blogs",
              "blogs/:slug",
              "achatwithchess",
              "chemeinsider",
            ].map((k) => (
              <Route
                key={k}
                path={k}
                element={<Resources key={k} page={k} />}
              />
            ))}
            {["gallery", "about", "contact", "join"].map((k) => (
              <Route
                key={k}
                path={k}
                element={<Community key={k} page={k} />}
              />
            ))}
            <Route path="/editor" element={<Editor />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <PageMotion />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
