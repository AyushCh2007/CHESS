const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const express = require("express");
test("archive and people records point to optimized assets with correct casing", () => {
  const files = new Set(fs.readdirSync("public/media"));
  for (const name of ["events", "alumni", "member", "faculty", "insider"]) {
    const rows = JSON.parse(
      fs.readFileSync("src/data/" + name + ".json", "utf8"),
    );
    for (const row of rows.flatMap((x) =>
      x.items ? [...(x.image ? [x] : []), ...x.items] : [x],
    )) {
      assert.ok(
        row.image && files.has(row.image + ".webp"),
        row.name || row.title,
      );
    }
  }
});
test("placement stories have unique URLs, body and contact", () => {
  const paths = new Set();
  for (const row of require("./src/data/stories.json")) {
    const slug = row.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "");
    assert.ok(
      slug && !paths.has(slug) && row.body && row.company && row.contact,
    );
    paths.add(slug);
  }
});
test("calendar entries are complete and registration deadlines precede their end", () => {
  for (const row of require("./src/data/updates.json").events) {
    const t = (s) => Date.parse(s + "+05:30");
    assert.ok(row.title && row.venue && row.details && row.eligibility);
    assert.ok(t(row.end) > t(row.start));
    if (row.deadline) assert.ok(t(row.end) >= t(row.deadline));
    for (const link of [row.url, row.rules, row.results].filter(Boolean))
      assert.equal(new URL(link).protocol, "https:");
  }
});
test("inbox rejects invalid requests and stores valid requests outside the public site", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chess-test-"));
  const before = process.env.CHESS_DATA_DIR;
  process.env.CHESS_DATA_DIR = dir;
  const app = express();
  require("./inbox.cjs")(app);
  if (before) process.env.CHESS_DATA_DIR = before;
  else delete process.env.CHESS_DATA_DIR;
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const url = "http://127.0.0.1:" + server.address().port + "/api/inbox";
  const file = path.join(dir, "inbox.jsonl");
  t.after(() => {
    server.close();
    if (fs.existsSync(file)) fs.unlinkSync(file);
    fs.rmdirSync(dir);
  });
  const submit = (body) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  assert.equal(
    (await submit({ topic: "Newsletter", email: "no" })).status,
    400,
  );
  assert.equal(
    (await submit({ topic: "Contact", email: "dean@example.org" })).status,
    400,
  );
  assert.equal(fs.existsSync(file), false);
  const message = {
    topic: "Mentorship",
    name: "Test",
    email: "test@example.org",
    message: "A talk",
  };
  assert.equal((await submit(message)).status, 201);
  assert.equal(JSON.parse(fs.readFileSync(file, "utf8")).message, "A talk");
  for (const topic of [
    "Correction",
    "Collaboration",
    "Recruitment",
    "Contact",
  ]) {
    assert.equal((await submit({ ...message, topic })).status, 201);
  }
  assert.equal((await submit({ ...message, topic: "Unknown" })).status, 400);
  const records = fs
    .readFileSync(file, "utf8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  assert.deepEqual(
    records.map((row) => row.topic),
    ["Mentorship", "Correction", "Collaboration", "Recruitment", "Contact"],
  );
  assert.equal((await fetch(url)).status, 404);
});
