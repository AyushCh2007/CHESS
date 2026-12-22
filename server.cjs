const express = require("express"),
  path = require("path"),
  fs = require("fs");
const app = express();
app.disable("x-powered-by");
require("./inbox.cjs")(app);
const root = path.join(__dirname, "build");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const pages = require("./src/data/pages.json");
for (const item of require("./src/data/events.json").filter((x) => x.image))
  pages["chemkriti" + item.id] = [
    "ChemKriti " + item.id,
    item.items.map((x) => x.title).join(", "),
    item.image,
  ];
for (const item of require("./src/data/stories.json"))
  pages[
    "blogs/" +
      item.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "")
  ] = [
    item.name + " · " + item.company,
    "A campus placement experience at " +
      item.company +
      " by " +
      item.name +
      ".",
  ];
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
app.use(express.static(root, { index: false }));
app.get("*", (req, res) => {
  const key = req.path.toLowerCase().replace(/^\/|\/$/g, "") || "home";
  const page =
    Object.hasOwn(pages, key) && key !== "home"
      ? pages[key]
      : req.path === "/"
        ? pages.home
        : null;
  if (!page) return res.status(404).send(html);
  if (key === "editor") res.set("X-Robots-Tag", "noindex");
  const title = escape(page[0] + " | ChESS NIT Durgapur");
  const description = escape(page[1]);
  const image = escape(
    (process.env.SITE_URL || "").replace(/\/$/, "") +
      "/media/" +
      encodeURIComponent(page[2] || "main3.jpg") +
      ".webp",
  );
  const metadata =
    "<title>" +
    title +
    '</title><meta property="og:title" content="' +
    title +
    '"><meta name="description" content="' +
    description +
    '"><meta property="og:description" content="' +
    description +
    '"><meta property="og:image" content="' +
    image +
    '">';
  res.send(
    html
      .replace(
        /<title>.*?<\/title>|<meta (?:property="og:[^"]+"|name="description")[^>]*>/g,
        "",
      )
      .replace("</head>", metadata + "</head>"),
  );
});
app.listen(process.env.PORT || 4175, process.env.HOST || "127.0.0.1");
