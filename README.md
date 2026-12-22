# ChESS · NIT Durgapur

The Chemical Engineering Students’ Society website brings together campus events, student and alumni profiles, placement experiences and illustrated engineering guides.

The site uses React 18, React Router 6 and an Express server. Its responsive neo-brutalist design pairs a graphite header and footer with bold typography, hard shadows and yellow, cyan, pink and lime accents. The interactive process diagram, photo viewer and festival archive support touch and keyboard navigation. The site also supports dark mode and reduced motion.

## Run locally

Install Node.js and npm. The development environment used for this project runs Node.js 26 and npm 11. Run the following commands from the directory containing `package.json`.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000) or use the address printed in the terminal. The development server loads the inbox handler through [src/setupProxy.js](src/setupProxy.js), so forms work without a second process.

### Test and preview the production build

```sh
node --test site.test.cjs
npm run build
npm run serve
```

Open [127.0.0.1:4175](http://127.0.0.1:4175). Rebuild after changing the frontend or its JSON content. Restart the server after changing server code or metadata.

The [Node test suite](site.test.cjs) checks image filenames and casing, placement-story URLs, event and registration dates, and inbox validation and storage. It uses a temporary inbox. `npm test` runs the separate React Scripts test runner.

## Explore the site

| Area | Routes | Features |
| --- | --- | --- |
| Society | `/`, `/about` | Interactive process equipment, flow controls, society milestones and membership |
| Events | `/events`, `/more`, `/chemkriti` | Searchable archive, registration details, festival programmes and zoomable posters |
| People | `/member`, `/faculty`, `/alumni` | Committee leads, faculty designations, alumni batches and links to stories and interviews |
| Resources | `/resources`, `/blogs`, `/achatwithchess`, `/chemeinsider` | Company filters, placement stories, recorded interviews and technical guides by subject |
| Gallery | `/gallery` | Photo albums, captions, thumbnails, swipe navigation and zoom |
| Get involved | `/join`, `/contact` | Recruitment, mentorship, collaboration, profile corrections and email update requests |

For a quick browser check, open a story from a filtered resource list and return to it. Switch ChemKriti editions, enlarge a poster and press Escape. Repeat on a narrow screen and check the menu, gallery gestures, dark mode and reduced-motion setting.

## Update content

See the [committee handbook](COMMITTEE.md) for publishing, archive maintenance and inbox handover.

1. Open [the local editor](http://localhost:3000/editor) to draft announcements, recruitment information and upcoming events. Enter dates in Indian Standard Time (UTC+05:30).
2. Export `updates.json` and compare it with [src/data/updates.json](src/data/updates.json). Merge the approved changes, preserving any other committee edits.
3. Run the tests, preview the production build and redeploy.

**The editor saves drafts in the current browser.** Anyone who can open the page can draft and export a file. Exporting does not publish changes or grant access to the inbox.

| Change | Where to edit |
| --- | --- |
| Routes, navigation and footer | [App.js](src/App.js) and [Footer.js](src/Footer.js) |
| People, events, stories, interviews and guides | JSON records in [src/data](src/data/) |
| Page titles and descriptions | [pages.json](src/data/pages.json) and [server.cjs](server.cjs) |
| Gallery images, album order and captions | [ui.js](src/ui.js) and [Community.js](src/Community.js) |
| Portrait crops and profile links | [People.js](src/People.js) |
| Company aliases and guide subjects | [Resources.js](src/Resources.js) |
| Theme colours, animation and finishing styles | [App.css](src/App.css), [Motion.css](src/Motion.css) and [Polish.css](src/Polish.css) |

Keep author names stable because they generate story URLs. Check exact name matches before linking alumni, interviews and stories. For a record with `image` set to `MyPhoto.jpg`, place `MyPhoto.jpg.webp` in [public/media](public/media/). Responsive images also need `MyPhoto.jpg.small.webp`. Filenames are case-sensitive on many hosts.

## Deploy

Build with `npm run build` and start the Node service with `npm run serve`. Keep the built assets, `server.cjs`, `inbox.cjs`, `src/data/` and installed dependencies available at runtime. Set the following environment variables on the host.

| Variable | Default | Purpose |
| --- | --- | --- |
| `HOST` | `127.0.0.1` | Address the server listens on. Use `0.0.0.0` when the hosting platform requires it. |
| `PORT` | `4175` | HTTP port |
| `SITE_URL` | Unset | Public HTTPS origin used to generate absolute social preview image URLs |
| `CHESS_DATA_DIR` | `.society-data/` in the project | Private, writable directory for inbox records |

The Node server handles direct links, page-specific social previews and form submissions. A static-only deployment needs a fallback to `index.html` for client routes and a separate implementation of `POST /api/inbox`.

### Inbox and privacy

[The inbox handler](inbox.cjs) appends one JSON record per submission to `inbox.jsonl`. Contact topics are defined in [contactTopics.json](src/data/contactTopics.json). Email update requests use the separate `Newsletter` topic. The service stores requests locally and sends no email.

Use a private persistent volume for `CHESS_DATA_DIR` in production. Keep it outside `public/` and `build/`, restrict access to the responsible committee members and never commit inbox records. Manual submissions during local development also write to the configured inbox.
