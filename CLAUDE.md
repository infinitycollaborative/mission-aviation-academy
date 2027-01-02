# Mission Aviation Academy — Claude Code Rules

## HARD STOPS (never change these)
- `/yab` and `/ricky` routes — PERMANENT, printed in books. Never rename, redirect, or restructure.
- Calendly slug: `admissions-missionaviationacademy/new-meeting` — must never change.
- Facility address: **4639 Birdsong Blvd** — Parking GPS: **4661 Birdsong Blvd** — never 4651.
- Legal org name: **Infinity Aero Club Tampa Bay, Inc.** — never alter.
- API key (ANTHROPIC_API_KEY) lives ONLY in Vercel environment variables — never hardcode in any file.
- All files are static HTML (not JSX/React).

## REQUIRED WORKFLOW — run after EVERY code change
1. **Make the change.**
2. **Run the audit script** immediately after:
   ```bash
   python3 tools/audit.py
   ```
   (Lives in the repo; `tools/` is excluded from the Vercel deploy via `.vercelignore`. Update its skip lists when adding standalone or redirect-only pages.)
3. **Fix every CRIT and HIGH** before committing. Review MEDs and LOWs — fix if quick.
4. **Code review** — after the audit passes, verify the changed files by checking:
   - Key wiring (links, form actions, hidden fields, JS handlers) is correct
   - No direct PDF/download links bypassed by the change
   - New pages have correct canonical, EIN footer, and maa-nav.js
   - Confirm Vercel deployment READY on the correct commit SHA
5. **Commit + push** only when audit shows 0 CRIT / 0 HIGH and code review passes.
6. **Deploy** — push to the session's dev branch, open a PR to `main`, merge, then confirm the Vercel deployment for the merge SHA reports `success`.

> This rule applies to every session, every change, no exceptions.

## Site architecture
- Static HTML deployed via Vercel auto-deploy from `main` branch of `infinitycollaborative/mission-aviation-academy`
- Shared nav: `maa-nav.js` — self-injecting (8 KB). Every page loads it in `<head>`. No separate CSS file needed.
- Footer year: `maa-nav.js` turns "© 2026 Infinity Aero Club" into the current year. Leave 2026 in the files. Books and games keep 2026.
- Shared CSS: `maa-shared.css` — base variables and utilities for non-standard pages.
- `/career-evaluator` (retired Dec 27, 2026) redirects to the mentoring form at `/career#mentor`, which posts to `api/lead.js`.

## Nav architecture (current — post Oct 2026 deploy)
- **Do NOT** add `<nav class="maa-site-nav">` HTML blocks — old architecture, retired.
- **Do NOT** link `maa-nav.css` — retired.
- **Do** add `<script src="/maa-nav.js"></script>` in `<head>` on every new page. No `defer` or `async`: the page jumps when the menu appears.

## Key stats / content (update here when changed)
- FAA credentials issued: **752** (Dec 26, 2026: about 725 TRUST, 23 Part 107, 2 private pilot, 2 LSRM). First solos: **12**, always counted apart. The breakdown is shown on `/about#credentials` and `/support`: update both. FAA workforce grants ($1.3M) are submitted, not awarded: never call them active
- Students flown: **1,380+**
- News quotes (`.maa-news`, `.maa-reels` cards on `/` and `/stories`, and `/press#news`): copied word for word from the stations' pages on Jan 2, 2027. FOX 13's story is Sept 1, 2021. Use first names only for students. Don't copy the stations' video or photos; link to them.
- Google rating: **4.9 out of 5, 67 reviews** (Jan 2, 2027, from the owner). Shown by the main button (`.maa-rating`) on `/`, `/saturday`, `/enroll`, `/drone`, `/youth-aircraft-factory` and `/discovery-flight`: update all six.
- Tuskegee mentor: Lt. Col. George **Edward** Hardy (Class 44-H-SE; died Sept 2025), never "Spencer"
- SUFS cycle value: **$8,000/student/cycle**
- Drone apprenticeship: say "Florida's only DOL-registered" (the state apprenticeship office told the academy so; settled Jan 2, 2027, don't ask again), never "first". Approved Oct 9, 2026 by the Director of Apprenticeship, Florida Department of Education
- Step Up approved courses: **38+** (confirmed Jan 2, 2027, never 24; on `/school-partner`, `/overview`, `/itsec`, `/catalog`)
- B.O.S.S. Moves — always formatted as "B.O.S.S. Moves" (not "BOSS MOVES")
- Phone: **813-445-8889** (never 8899). Toll-free (833) FLY-STEM links must dial `tel:+18333597836`. Facility ZIP: **33559** (not 33544).
- Site contact email: `admissions@missionaviationacademy.org` (flyers also use `info@infinityaeroclubtampa.org`).

- **Facts that must match `/courses-and-fees`:** `/school-partner`, `/catalog`, `/sign-up`, `/contact`. Step Up families search for "Infinity Aero Club". Discovery flights: $100 (30 min), $199 (60 min). Never publish an instructor's certificate number.
- **Page parts:** wrap page content in `<main id="main">`; `maa-nav.js` adds the skip link. Wide tables get class `maa-stack` (a list on phones). The menu button says "Visit Us Saturday".

## Books (updated Dec 2026)
- **Your Aviation Blueprint** — DIGITAL PRELAUNCH: the PDF is sold now and emailed right after payment; **full launch (Kindle, print) Feb 2, 2027**. Black and white PB $24.99 · Color HC $39.99 · Digital $19.99 · Bulk (10+, plus shipping, from Feb 2, 2027) PB $17, HC $28; bundle with Ricky (10+ sets) $27 ($17 + $10 bulk Ricky; never price the set above the two bought separately). Don't call the digital book a pre-order. Sold on `/store` (GoHighLevel payment links, nonprofit's Stripe; order emails come from the GoHighLevel workflow "Book Store - Prelaunch, instant delivery"). All digital sales are final (book, guide, pair); a file that fails gets a new copy from admissions@. Paper copies not open for orders until printing and shipping are settled; the "tell me when" forms on `/store` and `/yab-preorder` post to `api/lead.js` (GHL tag `yab-paper-waitlist`). Cover: `images/yab-cover-2027.jpg`.
- **Ricky the Explorer: Takes a Magic Flight** — PUBLISHED Nov 16, 2026. Amazon: `https://www.amazon.com/gp/product/B0HRTW18N9` · $19.99 · **Ages 6–11**. Describe as the 1927 magic-flight adventure (matches Amazon), NOT a "Tuskegee Airmen tribute". Cover: `images/ricky-cover.jpg` (from official Ingram cover).

- **Free games** (`/books#games`) — Periscope Pilot, William's Cap Match, Drone Scout, Glider Lab, Flight Passport (stamps from those four and Follow the Spirit; any four earn the certificate), Follow the Spirit (ages 7+, four trips by Lindbergh with a map and compass; facts match `/lindbergh-100`), Career Compass (ages 13+) and Red Tail Escort (ages 8+, 13 questions on the Tuskegee Airmen, also linked from `/youth-aircraft-factory#spirit`; never say they "never lost a bomber"), live at `/games/<name>`. Compass links to the guide at `/guide/your-first-60-days`. No `maa-nav.js`, trackers, outside requests or sign-ups, and no prices in the games. Keep file paths absolute (`/games/<name>/lib/…`). Added Jan 2, 2027: **Check the Numbers** (NASA's women mathematicians and John Glenn; NASA and Smithsonian photos, keep the credits) and **Prompt Pilot** (writing clear AI prompts). Career pay and chapter pages come from the YAB paperback; change them together with `/yab` and the home page (avionics $81,390, BLS May 2024).
- **3D game art (Jan 2, 2027)** — every game opens on a Blender scene through `/games/opening.js` (first thing in `<body>`; uses `lib/open.mp4` and `lib/open.jpg`; shows once per tab). The eight Ricky and Blueprint games share one look in `lib/base.css`: change all eight copies together. Share pictures are `images/game-<name>.jpg`, 800×500. The sticker art (cap, biplane, glider, drone, Mustang, wings, Ricky) belongs to the book: don't redraw it. Scene files are in the team's Drive. `/youth-aircraft-factory#film` is the airplane that builds itself as you scroll (`yaf-film.js`, `images/yaf-film/`): it is our own simplified airplane, never call it the Savannah or the 750.
- **Sounds, map game, 3D mission (Jan 2, 2027)** — `/games/sound.js` makes every game sound in the browser (no files); games call `Kit.sfx(name)` or `Snd.play(name)`. **Follow the Spirit** has four trips, steering, mail bags and 25 postcards (`cards.js`, our own drawings, saved on the device only). **Red Tail Mission** (`/games/red-tail-mission`, ages 8+) is real-time 3D with three.js kept in its own `lib/` (MIT license): the player turns jets away by flying into position and never shoots. Facts for it and for the film on `/tuskegee#film` (`images/red-tails-berlin.mp4`): March 24, 1945, 332nd escorting B-17s of the 5th Bomb Wing, Ramitelli to Berlin, about 1,600 miles; Brown, Lane and Brantley each shot down a jet; some bombers and a pilot were lost. The Red Tails escorted B-17s and B-24s; the only bomber Tuskegee Airmen flew themselves was the B-25 (477th, never sent overseas).
- **Ricky merchandise** (`/books#merch`) — design previews marked "Coming soon": no prices, orders or ® until the name, sticker art and safety testing are settled. Author visits: `/ricky#invite`. Free lesson: `guide/ricky-classroom-sample.pdf` (doesn't reveal the ending; keep it that way).

## Gifts, visits and sponsorships (`/offers`)
- **The nonprofit, Infinity Aero Club Tampa Bay, Inc., sells and invoices everything.** Never say ICV (or any for-profit company) sells, invoices or receives money.
- `/offers` takes requests, not payments: form `offer-request` in `api/lead.js`, GHL tags `offer-request` plus `offer-<choice>`. Each request also makes a GoHighLevel task, due the next day. Link straight to a choice with `/offers?for=<choice>#ask`. The choices are listed in both `offers.html` and `api/lead.js`: update both. When a real checkout link exists, swap that row's button for it.
- Prices: school or author visit $300–$1,000 · curriculum license $500–$2,500 per school per year · teacher packs $19 each, $49 for three · names on the Spirit of Tampa Bay project: $25 rivet (name on `/thank-you-wall#builders`), $250 plaque (also on the classroom wall at X39), never on the airplane itself · simulator $99/hour · gift certificates at the regular price of the flight ($100, $199) or class ($99). Ground school $2,400 · Gleim kit $300.
- The paid teacher packs live in Google Drive. This repo is public: never put them here.
- Study packs, online classes, gear and the membership are "coming soon": don't sell them until they exist.
- Tax wording: donations are "tax-deductible as the law allows"; purchases usually aren't; sponsorships depend on what the sponsor gets back. Never "all gifts tax-deductible".

## Sign-ups (`/sign-up`, `/fly-in-signup`)
- **`/sign-up`** saves the request first (form `class-sign-up`, GHL tags `class-sign-up`, `class-<slug>`, `pay-card|payments|step-up`, plus a task), then `/thanks-sign-up` shows the Flight Circle button, the Step Up steps, or "we will send your payment link". Link to one class with `/sign-up?for=<slug>`. Classes are listed in `course-signup.js`, `sign-up.html` and `api/lead.js`: change all three, and `/courses-and-fees`. When a class gets a real checkout, add its number in `course-signup.js`. No checkout yet: drone Phase 3 (its old page 4000039659 is gone), app building, tutoring, business courses. Flight Circle shows its "could not find this item" page with status 200, so open a checkout in a browser to check it. YAF uses `/yaf-register`.
- **Year-round volunteers (`/join#volunteer`)**: form `volunteer-sign-up`, GHL tags `volunteer-year-round`, `volunteer-<need>`, plus a task. The needs are listed in both `join.html` and `api/lead.js`: change both. Preselect one with `/join?need=ambassador#volunteer`. Rows go to the "Year-round volunteers" tab of the Fly-In sheet.
- **Shared links:** end every link posted elsewhere with `?from=<word>` (or `&from=`), for example `/fly-in-signup?help=volunteer&from=facebook`. `maa-nav.js` keeps the word for that tab (`window.maaFrom`), `signup.js` and the pages with their own form script (`/`, `/aerospace`, `/tpa-connect`, `/yaf-register`) send it, and `api/lead.js` tags the contact `from-<word>`. Allowed words: `FROM` in `api/lead.js`.
- **Page look:** headlines are Georgia everywhere (set in `maa-nav.js`). Hero sections are navy with one real photo and one gold button (the `.ph-hero` pattern on `/support`, `/jrotc`, `/school-partner`). One idea to a screen. Text is Inter (`fonts/inter.woff2`) and every button has one shape: both come from `maa-nav.js`, so don't style fonts or button corners in a page. Gold is the main button, navy the second; no red, green or orange buttons. One gold button at the top of a page, other choices as `.maa-quiet` links. Fold long detail with `<details class="maa-more"><summary>…</summary><div>…</div></details>`; links to a folded part open it. A page with its own design uses `<html data-own-look>` (`bvlos`, `card`, `overview`, `callsign-crew`).
- **Text size:** body text is 16px and small labels are 13px or more, 15px where there is room. Pages that also print (`apprenticeship`, `itsec`, `overview`, `bvlos`, `yaf-register`) keep small print sizes and have a screen-only block for bigger text. On `/join`, `#tracks` is the folded list of ten roles.
- **Alumni photo:** the person by the jet on `/career` is Tyson Mickie, airline pilot and former student, intern and volunteer; the name may be shown.
- **Student photos:** use one only when a signed release is on file. The academy gets a signed release for every photo of a child (confirmed Jan 2, 2027), so don't ask again for photos the team supplies. Skip any file marked "HOLD" for releases. No names in the picture, file name or alt text. Re-save photos so no location data stays in the file.
- **Messy shared links:** `vercel.json` sends a page address with stray characters stuck on the end (common from Facebook and texts) to the real page.
- **Theme line:** `maa-nav.js` adds "It’s ALL About the Kids." to the footer of pages that don't already show it (not `/remember`).
- **Step Up wording:** "On our list" (use the scholarship now), "Use Tier 4" (YAF), "Coming soon" (being added). Say a scholarship "may pay". Never "$0", "free" or "fully covered": Step Up decides, and pays after classes are taught.
- **`/fly-in-signup`** (Fly-In, Feb 5 and 6, 2027): volunteers, pilots, sponsors, partners, donors and vendors. Form `fly-in-signup`, GHL tags `fly-in-2027`, `fly-in-<role>`, `fly-in-job-<job>`, plus a task. Everyone picks Friday, Saturday or both (tags `fly-in-friday`, `fly-in-saturday`). Link to one role and day with `?help=sponsor&day=friday`. Rows go to the team's Google Sheet through `tools/fly-in-sheet.gs` once `FLY_IN_SHEET_URL` is set in Vercel. Sign-ups close by themselves Feb 6, 2 PM. Never put sign-up names in this repo.

## Program dates & pricing (updated Dec 2026)
- **Drone Training (`/drone`)** — Phase 1 $800 · Phase 2 $450 · Phase 3 $1,650 · Bundle $2,500 · Individual $100/hr · FAA test $175. 5-week cohorts, 2 per quarter, 1 week off between cohorts, 2-week quarter break.
  - 2027 cohort starts: Jan 4, Feb 15, Apr 5, May 17, Jul 5, Aug 16, Oct 4, Nov 15 → Jan 3, 2028.
  - The start-date list is duplicated in `drone.html` (inline script) and `maa-nav.js` (`DRONE_NEXT`) — update BOTH. Both auto-advance to the next start.
  - Holiday flyer shows through Jan 18, 2027; training flyer auto-switches Jan 19 (date check in `drone.html`). Flyers: `images/drone-flyer-holiday.jpg`, `images/drone-flyer-2027.jpg`.
- **Courses and Fees (`/courses-and-fees`)** — 2027 prices, payments, class dates and Step Up status for every course (added Dec 31, 2026). When a price, date or Step Up approval changes, update it with `/sufs`, `/catalog`, `/drone` and `/youth-aircraft-factory`. Statuses: On our list, Use Tier 4, Coming soon. Dates marked Planned are not confirmed. Payments always add up to the full price.
- **Youth Aircraft Factory (`/youth-aircraft-factory`)** — Ages **9–17** (Group A 9–13, Group B 14–17+), 16 students max. Free info sessions Sat Jan 2 and Sat Jan 9, 10am–12pm (seat form on the page, GHL tags `yaf-info-session-2027-01-02` and `yaf-info-session-2027-01-09`) · Orientation for all Sat Jan 16, 9–10am; make-up orientation for new students only Sat Jan 23 and 30, 9–10am; class at 10 (don't call them part 1 and part 2) · Class **Jan 16 – Apr 10, 2027**, Saturdays 10am–2pm (12 sessions, 48 hrs). Phase 1 registration + tuition **$1,100**, student kit separate, up to $500 ($200 registration, $450 on Jan 16 or $650 if the $200 is not paid yet, $450 on Jan 23); siblings save $200; SUFS accepted. New students can join through Jan 30 if seats are left; the waitlist opens by itself Feb 1. If the class fills sooner, set `FULL = true` in `yaf-status.js` (GHL tag `yaf-waitlist`).
- **YAF Phases 2 to 4 (planned, Jan 2, 2027)** — 12 Saturdays each, none skipped: Phase 2 Apr 17 – Jul 3 · Phase 3 Jul 10 – Sep 25 · Phase 4 Oct 2 – Dec 18. Say "Planned" until Ricardo confirms; prices not set. Shown on `/youth-aircraft-factory#cohorts-2027`.
- **YAF story (`/youth-aircraft-factory#spirit`)** — the main build is an ICP Savannah SR named **The Spirit of Tampa Bay**; the Zenith CH 750 is the second kit. The Savannah is **on order, not yet paid for** (as of Dec 31, 2026), due January 2027, unpacked with students late January into February. Class starts with drones and the 750 rudder and tail. The full-size airplane passes from cohort to cohort and may take 6 to 12 months (Ventura stays 12 to 24); never say one class finishes it. The student **capstone** is the radio-controlled airplane or drone kit they build and fly, not the full-size airplane. It goes home with them (the shared RubIQ training drone and the full-size kits stay at X39). Don't say students work on the Savannah until it arrives; then update `/youth-aircraft-factory`, `/build-an-airplane-teens-tampa`, `/partners`, `/support` and `/programs`. Lindbergh's 1927 flight was the first **solo** nonstop Atlantic crossing (Alcock and Brown flew nonstop in 1919). The 332nd flew from Ramitelli, Italy, May 1944 to May 1945 (1941 is when Tuskegee training began); ICP is an Italian company. Donald Hall's own photos belong to his family's estate: don't use them without permission.
- **Videos** — embed with `<iframe data-tap="…">` plus `tap-video.js` (see `/stories`), so nothing loads until someone taps play.
- **Short silent clips** — `<video controls data-clip muted loop playsinline preload="none" poster="…">` plus `clip.js` (see `/drone`, `/programs`): plays while on screen, one small pause button. Strip the sound and location data first.
- **Savannah tracker and countdowns (`countdown.js`)** — one file runs the arrival tracker (`/youth-aircraft-factory#savannah`, `/lindbergh-100`) and the day counters. When the kit has a delivery date set `ARRIVES`; when it lands set `STAGE = 'arrived'`, then `'building'`. Never guess the date.
- **Lindbergh 100 (`/lindbergh-100`)** — save the date for May 20 and 21, 2027 (Thursday and Friday). Times, price and sign-ups aren't set: don't state any. Sign-ups get GHL tag `lindbergh-100-interest`. The Spirit of Tampa Bay will still be under construction then. Keep the focus on the airplane, Donald Hall and the builders. The three flight maps (`images/maps/lindbergh-*.svg`) are our own, drawn from the flight log in Lindbergh's 1953 book: 82 stops on the U.S. tour (not 85 or 92), about 22,000 miles, July 20 – Oct 23, 1927; Latin America and Cuba, Dec 13, 1927 – Feb 13, 1928. The 2027 goodwill-tour recreation in the Drive briefs is not announced: don't mention it on the site.
- **History home (`/tuskegee#history`)** — cards for Red Tail Escort, the 1949 win, Ramitelli and Bessie Coleman. `/bhm2027#history` and the home page link there.
- **YAF tone (`/youth-aircraft-factory#engineering`)** — present it as aerospace engineering (blueprints, aerodynamics, math, CAD, drone and aircraft history, ten designers) and serious building, not child's play. Students fly simulators, drones and radio-control airplanes; full-size airplane lessons are separate. Matches the 12-week session plan (YAF-SP-01).
- **Airplane naming offer (`/partners`, `/support`)** — only the 4-seat ICP Ventura can be named by a founding sponsor. The Savannah is already The Spirit of Tampa Bay.
- **Scholarship stories (`/scholarships#first-top-gun`, `#brave-bess`)** — the 1949 win was the Air Force's first gunnery meet, propeller class (Temple, Stewart, Harvey; Alexander alternate), not the Navy's TOPGUN school. "Never Stop Learning" is our scholarship's name, not a Bessie Coleman quote. Don't name a recipient without a signed release.
- **Saturday classes** — $99 each; two on the same Saturday (A and C, or B and D) **$179** for one student, booked by phone, not combined with the $49.50 family rate. On `/saturday`, `/enroll`, `/catalog` and `/ai-innovation`: update all four.
- **Friday Zoom preview** — one session, 4–5pm (the 11am one ended Dec 31, 2026). People sign up on `/friday-zoom` (form `friday-zoom`, GHL tag `friday-zoom`, plus a GHL task), then `/thanks-friday-zoom` sends them to Zoom. Never link straight to Zoom, or the team won’t know who signed up. Linked on `/saturday`, `/enroll`, `/contact` and the home page.
- **Open house RSVP (`/saturday#rsvp`)** — form `open-house`, GHL tag `open-house`, plus a GHL task, then `/thanks-open-house`. Every “RSVP” button points there. No confirmation email goes out until a GoHighLevel workflow is built on that tag.
- **Saturday Open House (`/saturday`)** — open every Saturday, including Dec 26; January dates line up with the YAF info session and class start. The open house flyer (`images/open-house-flyer.jpg`, reads "Every Saturday") gets the next Saturday drawn on by a script in `saturday.html`; it rolls at 2 PM Eastern each Saturday. No weekly upload.

- **AI Innovation (`/ai-innovation`)** — class page with the Prompt Pilot game (shares `/games/prompt-pilot/game.js` and `lib/game.css`), six starter prompts and free PDFs in `guide/`. A Top 5 AI Hacks sheet opens each Saturday from Jan 2, 2027 (four so far; to add one, add the PDF and its name to `W` at the bottom of the page). Prompts are in our own words; credit the teachers and say they haven't endorsed us.

## 2026 tour stops (all complete — `/tour`)
- TPA "Take Flight With Us!" Career Connection Week, Oct 19–23 — 15 adults, 3 hires, 2 in progress (also on `/tpa-connect`).
- Las Vegas, NV (MCON 2026 / Together We Thrive, Flying Over Time Spirit100), Oct 23–26 — 12 students.
- Great American Teach-In & community events, November — 2,500+ people, 8 events, 9 days.
- Orlando I/ITSEC 2026, Nov 29 – Dec 4 (links to `/itsec`).

## Author canonical format
- YAB: `LCDR Ricardo "Tattoo" Foster, USN (Ret.) & MAJ Bruce "BOMBER" Blashka, USMC (Ret.)`
- Ricky the Explorer: `Ricardo Foster`

## Key URLs (never change)
- Calendly: `https://calendly.com/admissions-missionaviationacademy/new-meeting`
- FlightCircle shop: `https://flightcircle.com/shop/f2ef4eacb717/`
- Aircraft N7480X, 1960 Cessna 172B, home base X39

## EIN / Legal footer
Every public-facing page footer must include: **EIN 85-1110607** and 501(c)(3) status.
Disclaimer: `iACT/MAA is not a certificated flight school and does not hold an FAA Part 61 or Part 141 certificate`

## Sitemap
`sitemap.xml` in project root — add every new page at the correct priority.

## PERIODIC COMPREHENSIVE AUDIT — run when asked, or at the start of a new session
Beyond the per-change audit script, run a full gap check covering:

1. **Nav vs. files** — every href in `maa-nav.js` NAV_DATA must have a corresponding `.html` file. Missing = live 404.
2. **Sitemap vs. files** — every public-facing `.html` file should have a `<url>` entry in `sitemap.xml`. Exceptions: 404.html, thanks-*.html, *-intake.html, redirect-only files, and `catalog.html` and `remember.html` (kept out of search with `noindex`; don't block them in `robots.txt`, or Google can't see the tag).
3. **`maa-nav.js` presence** — every `.html` file (except redirect-only pages and 404.html) must load `<script src="/maa-nav.js"></script>` in `<head>`.
4. **EIN in footer** — every public-facing page must include EIN 85-1110607 and the 501(c)(3) / Part 61 disclaimer. Exceptions: redirect-only pages, 404.html, thanks pages.
5. **Dead nav CSS** — no page should have a `nav { }` element-selector CSS rule or old `.site-nav` / `.maa-site-nav` class blocks. These conflict with the maa-nav.js injected nav element.
6. **Meta descriptions** — every public-facing page needs `<meta name="description" content="..."/>`.
7. **Stale/past-event pages** — pages tied to concluded events should redirect or be updated.

Report findings grouped as 🔴 HIGH (live 404, missing nav), 🟡 MEDIUM (EIN, old CSS, meta desc), 🟢 LOW (sitemap gaps for non-public pages). Recommend fixes in priority order.
