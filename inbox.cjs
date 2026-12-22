const contactTopics = require("./src/data/contactTopics.json");
const path = require("path");
const fs = require("fs/promises");
const express = require("express");
module.exports = function setup(app) {
  const dir =
    process.env.CHESS_DATA_DIR || path.join(__dirname, ".society-data");
  const requests = new Map();
  app.post("/api/inbox", express.json({ limit: "16kb" }), async (req, res) => {
    if (
      !req.is("application/json") ||
      req.get("sec-fetch-site") === "cross-site"
    )
      return res.sendStatus(403);
    const { topic, email, name = "", message = "" } = req.body || {};
    const valid = (s, max) =>
      typeof s === "string" && s.trim() && s.length <= max;
    if (
      typeof topic !== "string" ||
      (topic !== "Newsletter" && !Object.hasOwn(contactTopics, topic)) ||
      !valid(email, 254) ||
      !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
      (topic !== "Newsletter" && (!valid(name, 100) || !valid(message, 2500)))
    )
      return res.sendStatus(400);
    const now = Date.now();
    for (const [ip, item] of requests)
      if (item.until <= now) requests.delete(ip);
    const item = requests.get(req.ip) || { until: now + 60000, count: 0 };
    requests.set(req.ip, item);
    if (++item.count > 10) return res.sendStatus(429);
    try {
      await fs.mkdir(dir, { recursive: true, mode: 0o700 });
      const entry = {
        time: new Date().toISOString(),
        topic,
        email,
        ...(topic === "Newsletter" ? {} : { name, message }),
      };
      await fs.appendFile(
        path.join(dir, "inbox.jsonl"),
        JSON.stringify(entry) + "\n",
        { mode: 0o600 },
      );
      res.status(201).json({ saved: true });
    } catch {
      res.sendStatus(503);
    }
  });
};
