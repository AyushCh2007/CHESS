import ProcessDiagram from "./ProcessDiagram";
import { useSwipe } from "./Motion";
import { useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
export const email = "chessnitd2020@gmail.com";
export const socials = {
  Instagram: "https://www.instagram.com/chess_nit_dgp/",
  Facebook: "https://www.facebook.com/Chessnitd",
  YouTube: "https://www.youtube.com/channel/UCZ-mhpK4AzJzpa3yZTR_P9w",
};
export function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <use href={"/icons.svg#" + name} />
    </svg>
  );
}
export function Action({
  to,
  children,
  icon = "arrow-right",
  className = "",
  ...rest
}) {
  const props = {
    ...rest,
    className: "btn " + className,
    children: (
      <>
        {children}
        {icon && <Icon name={icon} size={18} />}
      </>
    ),
  };
  return to?.startsWith("/") ? (
    <Link {...props} to={to} />
  ) : to ? (
    <a href={to} {...props}>
      {props.children}
    </a>
  ) : (
    <button {...props} />
  );
}
export function Intro({ label, title, children }) {
  return (
    <section
      className={
        "intro pattern " + (title.startsWith("ChemKriti") ? "festival" : "")
      }
    >
      <div className="wrap">
        <ProcessDiagram />
        <div className="kicker">{label}</div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </section>
  );
}
export function Heading({ label, title, to, link }) {
  return (
    <div className="heading">
      <div>
        {label && <div className="kicker">{label}</div>}
        <h2>{title}</h2>
      </div>
      {to && (
        <Link className="textlink" to={to}>
          {link}
          <Icon name="arrow-right" />
        </Link>
      )}
    </div>
  );
}
export const media = (file, small = false) =>
  "/media/" + encodeURIComponent(file) + (small ? ".small" : "") + ".webp";
export function Photo({
  file,
  alt = "",
  responsive = false,
  priority = false,
  slide = false,
  ...props
}) {
  return (
    <img
      onLoad={
        slide
          ? (e) => {
              // Keep the previous frame on screen until the new file has decoded.
              const img = e.currentTarget;
              if (
                !img.animate ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              img.animate(
                [
                  { transform: "scale(1.045)", opacity: 0.64 },
                  { transform: "scale(1)", opacity: 1 },
                ],
                { duration: 380, easing: "cubic-bezier(.2,.72,.18,1)" },
              );
            }
          : undefined
      }
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      src={media(file)}
      srcSet={
        responsive
          ? media(file, true) + " 720w, " + media(file) + " 1600w"
          : undefined
      }
      sizes={responsive ? "(max-width:800px) 100vw, 55vw" : undefined}
      alt={alt}
      {...props}
    />
  );
}
export const gallery = [
  ["main3.jpg", "An evening on campus"],
  ["Group-Photo.jpeg", "The ChESS team"],
  ["Events.JPG", "Inside a ChESS session"],
  ["Teachersdaypic.JPG", "Teachers’ Day"],
  ["main5.jpg", "Lighting the inaugural lamp"],
  ["main.jpg", "Department freshers’ meet"],
  ["main2.jpg", "Student celebrations"],
  ["main4.jpg", "ChESS gathering"],
  ["INAUGURATION_1.PNG", "ChemKriti 2022 inauguration"],
  ["INAUGURATION_2.PNG", "ChemKriti 2022 ceremony"],
];
export function Viewer({ items, index, onClose, onSelect, filmstrip = false }) {
  const dialog = useRef();
  const strip = useRef();
  const [zoom, setZoom] = useState(false);
  const imageBox = useRef(null);
  const point = useRef({ x: 0.5, y: 0.5 });
  function toggleZoom(e) {
    const box = imageBox.current;
    const img = box.querySelector("img");
    if (!zoom && e.detail && img.naturalWidth) {
      // Locate the tap relative to the fitted image, excluding letterboxing.
      const rect = box.getBoundingClientRect();
      const scale = Math.min(
        rect.width / img.naturalWidth,
        rect.height / img.naturalHeight,
      );
      point.current = {
        x:
          0.5 +
          (e.clientX - rect.left - rect.width / 2) / (img.naturalWidth * scale),
        y:
          0.5 +
          (e.clientY - rect.top - rect.height / 2) /
            (img.naturalHeight * scale),
      };
    } else point.current = { x: 0.5, y: 0.5 };
    setZoom(!zoom);
  }
  useLayoutEffect(() => {
    const box = imageBox.current;
    box.scrollLeft = zoom
      ? point.current.x * box.scrollWidth - box.clientWidth / 2
      : 0;
    box.scrollTop = zoom
      ? point.current.y * box.scrollHeight - box.clientHeight / 2
      : 0;
  }, [zoom]);
  const swipe = useSwipe(move, toggleZoom, zoom);
  useLayoutEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  useLayoutEffect(() => {
    const track = strip.current;
    if (!track) return;
    const active = track.children[index];
    track.scrollLeft =
      active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
  }, [index]);
  const [file, title] = items[index];
  function choose(next) {
    setZoom(false);
    onSelect(next);
  }
  function move(delta) {
    choose((index + delta + items.length) % items.length);
  }
  return (
    <dialog
      aria-label={title}
      ref={dialog}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
      onKeyDown={(e) => {
        if (
          zoom &&
          e.target === imageBox.current &&
          e.key.startsWith("Arrow")
        ) {
          e.preventDefault();
          const box = imageBox.current;
          if (e.key === "ArrowLeft") box.scrollLeft -= 80;
          if (e.key === "ArrowRight") box.scrollLeft += 80;
          if (e.key === "ArrowUp") box.scrollTop -= 80;
          if (e.key === "ArrowDown") box.scrollTop += 80;
          return;
        }
        if (
          items.length > 1 &&
          (e.key === "ArrowLeft" || e.key === "ArrowRight")
        ) {
          e.preventDefault();
          const delta = e.key === "ArrowLeft" ? -1 : 1;
          if (strip.current?.contains(e.target))
            strip.current.children[
              (index + delta + items.length) % items.length
            ].focus({ preventScroll: true });
          move(delta);
        }
      }}
    >
      <div className="viewer">
        <div className="viewerbar">
          <strong aria-live="polite" aria-atomic="true">
            {title}
            <span className="sr-only">
              , {index + 1} of {items.length}
            </span>
          </strong>
          <button className="round" aria-label="Close" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        <button
          className={"viewimg " + (zoom ? "zoom" : "")}
          ref={imageBox}
          aria-label="Toggle zoom"
          aria-describedby="viewer-help"
          aria-pressed={zoom}
          {...swipe}
        >
          <Photo slide priority file={file} alt={title} />
        </button>
        <span className="sr-only" id="viewer-help">
          {zoom
            ? "Use the arrow keys to move around the enlarged image."
            : (items.length > 1
                ? "Use Left and Right to change images. "
                : "") + "Press Enter to zoom."}{" "}
          Press Escape to close.
        </span>
        {filmstrip && (
          <div
            ref={strip}
            role="group"
            aria-label="Choose photograph"
            className="filmstrip"
          >
            {items.map(([image, caption], i) => (
              <button
                key={image}
                aria-label={caption}
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <img
                  alt=""
                  src={media(image, true)}
                  decoding="async"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}
        <div className="viewerbar">
          {items.length > 1 && (
            <>
              <button
                className="round"
                aria-label="Previous"
                onClick={() => move(-1)}
              >
                <Icon name="arrow-left" />
              </button>
              <span>
                {index + 1} / {items.length}
              </span>
            </>
          )}
          <button
            className="zoom-control"
            onClick={() => {
              point.current = { x: 0.5, y: 0.5 };
              setZoom(!zoom);
              imageBox.current.focus({ preventScroll: true });
            }}
          >
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          {items.length > 1 && (
            <button className="round" aria-label="Next" onClick={() => move(1)}>
              <Icon name="arrow-right" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
export function Gallery({ items = gallery, album = items }) {
  const [index, select] = useState(null);
  return (
    <div className="tiles gallery-spread">
      {items.map((photo, i) => {
        const [file, title] = photo;
        return (
          <button
            className="tile"
            key={file}
            aria-haspopup="dialog"
            onClick={() => select(album.indexOf(photo))}
          >
            <Photo
              file={file}
              responsive
              sizes={
                i === 0
                  ? "(max-width:800px) 90vw, 50vw"
                  : "(max-width:800px) 45vw, 25vw"
              }
            />
            <span className="tile-label">
              {title}
              <Icon name="expand" size={17} />
            </span>
          </button>
        );
      })}
      {index !== null && (
        <Viewer
          filmstrip
          index={index}
          items={album}
          onSelect={select}
          onClose={() => select(null)}
        />
      )}
    </div>
  );
}
export const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
export function useFilter(
  options = [],
  placeholder = "Search",
  filterLabel = "companies",
) {
  const [params, set] = useSearchParams();
  const choices = [...new Set(options.filter(Boolean))];
  const q = params.get("q") || "",
    group = choices.includes(params.get("group")) ? params.get("group") : "";
  function update(key, val) {
    const next = new URLSearchParams(params);
    val ? next.set(key, val) : next.delete(key);
    set(next, { replace: true });
  }
  function clear() {
    const next = new URLSearchParams(params);
    next.delete("q");
    next.delete("group");
    set(next, { replace: true });
  }
  return {
    q,
    group,
    matches: (str) => str.toLowerCase().includes(q.toLowerCase().trim()),
    bar: (
      <div className="filters" role="search">
        <label>
          <Icon name="search" />
          <input
            type="search"
            placeholder={placeholder}
            aria-label={placeholder}
            value={q}
            onChange={(e) => update("q", e.target.value)}
          />
        </label>
        {choices.length > 0 && (
          <select
            aria-label={"Filter by " + filterLabel}
            value={group}
            onChange={(e) => update("group", e.target.value)}
          >
            <option value="">All {filterLabel}</option>
            {choices.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        )}
        {(q || group) && (
          <button className="textlink" onClick={clear}>
            Clear
          </button>
        )}
      </div>
    ),
  };
}
export function ResultStatus({ count, noun = "result" }) {
  return (
    <p role="status" className={count ? "result-count" : "result-empty"}>
      {count
        ? count + " " + noun + (count === 1 ? "" : "s")
        : "No matches. Try a shorter search or clear the filters."}
    </p>
  );
}
export function Tabs({ items, active, label = "Section" }) {
  return (
    <nav className="tabs" aria-label={label}>
      {Object.entries(items).map(([url, label]) => (
        <Link
          key={url}
          to={url}
          aria-current={active === url ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
export function NotFound() {
  return (
    <section className="wrap section">
      <h1>Page not found</h1>
      <div className="actions">
        <Action to="/">Back to home</Action>
        <Action className="secondary" to="/chemkriti">
          ChemKriti archive
        </Action>
        <Action className="secondary" to="/resources">
          Student resources
        </Action>
      </div>
    </section>
  );
}
