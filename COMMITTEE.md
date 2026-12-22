# Maintaining ChESS at NIT Durgapur

## Run the site

From the chess-website directory with Node and npm installed, use `npm ci` in a fresh checkout. For development use `npm start`. For the full preview run `npm run build` followed by `npm run serve`. Visit http://127.0.0.1:4175. Run `node --test site.test.cjs` to check archive images, story URLs, schedules and inbox handling.

## Publish an update

1. Open /editor locally. This is a draft editor, available to anyone without publishing rights. Drafts stay in the current browser. Enter a short announcement or edit recruitment information. Use approved HTTPS links. All dates use Indian Standard Time.
2. Add events with a title, description, venue, eligibility and start and end times. Use ChemKriti in a festival event title to include it in the festival listing and show the countdown. Registration opens via the provided form link and disappears at the deadline. Events become past entries at the end time. Rules, sponsors, contact and result links are optional. When recruitment ends, revise any dated language in the description.
3. Export the JSON file and compare it to src/data/updates.json before replacing that file. Check that other committee changes are preserved. Review the diff, test, rebuild and redeploy. Exporting alone has no effect on the public site.
4. Check application links and recurring announcements each week. Record outcomes after events. At handover, review the roster, verify current faculty roles and ask permission for public portraits and contact details.

## Edit the archive

- src/data/member.json, faculty.json and alumni.json drive the people pages. The group is a graduation year or programme. Optional profile and company fields can be added to approved records. An exact name match links alumni to a placement story. Check that the people match.
- src/data/stories.json stores placement accounts. Keep the author’s name stable because it generates the shared URL. Use an approved mailto or HTTPS contact. Talks and infographics live in talks.json and insider.json. The equipment explorer matches infographic titles in Equipment.js.
- src/data/events.json contains the original festival announcements and other events. An old invitation is archival copy. Dates and open registrations belong in updates.json.
- The originals in src/assets and previous components in src/Components remain available. Edit the current pages in src and their JSON records. For a new profile use an oriented WebP up to 640 pixels wide in public/media. For example, for image value MyPhoto.jpg create MyPhoto.jpg.webp. For responsive gallery shots include a 720px MyPhoto.jpg.small.webp as well as the large image. Match upper and lower case exactly. Gallery captions and order are in src/ui.js.
- In src/data/pages.json each entry supplies the title and description. Set SITE_URL to the actual HTTPS origin to generate absolute preview images. The Node server reads the metadata and story records at startup.

## Handle messages and updates

The Node service and development server accept form submissions at /api/inbox. Messages, mentorship enquiries, recruitment questions and email update requests are written one JSON record per line to .society-data/inbox.jsonl. A newsletter record is a request to receive news. The service does not send messages, forward inquiries or automatically subscribe people to a third-party mailing list.

Use a private persistent volume outside public and build for CHESS_DATA_DIR in production. Give only the responsible committee members access. Check new messages regularly and reply via the society account. Confirm signups before mailing, handle opt-outs, remove stale data and keep any backups private. Do not commit or publish the inbox. Plan rate limits at the reverse proxy before public deployment. The included in-process limit is per connecting address.

Deploy the project with the Node service, source JSON records and built assets. Set HOST and PORT as required by the host. A static-only host needs a separate implementation of /api/inbox and a fallback to index.html for client routes. Without a working backend the form reports a failure and provides the society email. Do not publish the development server.

