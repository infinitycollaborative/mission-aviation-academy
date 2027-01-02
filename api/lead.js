/**
 * Relays website form submissions into GoHighLevel.
 *
 * The browser never sees the GHL token — it posts here, and this function
 * calls GHL server-side. Everything after the contact lands (confirmation
 * email, the guide link, pre-order notifications, nurture sequences) is a
 * GHL workflow triggered by the tags below. No email is sent from here.
 *
 * CommonJS on purpose: the repo has no package.json, so Vercel's Node
 * runtime treats api/*.js as CommonJS. Node 18+ provides global fetch.
 *
 * Required environment variables (Vercel → Settings → Environment Variables):
 *   GHL_API_TOKEN   Private Integration Token, scoped to contacts.write
 *   GHL_LOCATION_ID The sub-account ID this site feeds
 *
 * Optional:
 *   FLY_IN_SHEET_URL The web app link of the Google Sheet that lists Fly-In
 *                    sign-ups (script: tools/fly-in-sheet.gs)
 */

const GHL_ENDPOINT = "https://services.leadconnectorhq.com/contacts/upsert";
const GHL_NOTES_ENDPOINT = (contactId) =>
  `https://services.leadconnectorhq.com/contacts/${encodeURIComponent(contactId)}/notes`;
const GHL_TAGS_ENDPOINT = (contactId) =>
  `https://services.leadconnectorhq.com/contacts/${encodeURIComponent(contactId)}/tags`;
const GHL_TASKS_ENDPOINT = (contactId) =>
  `https://services.leadconnectorhq.com/contacts/${encodeURIComponent(contactId)}/tasks`;
const GHL_API_VERSION = "2021-07-28";

// Each form maps to the tags that fire its GHL workflow, and where the
// visitor lands afterwards. Adding a form = adding an entry here.
// redirect: null means the form handles its own UI (no page navigation).
const FORMS = {
  // Four free drone downloads for one email. The class and event emails are a
  // separate, unticked box, so "website-signup" (which a general GHL workflow
  // may use) is added only for people who tick it.
  "drone-downloads": {
    tags: ["drone-free-downloads"],
    newsTags: ["drone-class-news", "website-signup"],
    source: "Website — Free drone downloads",
    redirect: "/thanks-drone-downloads",
  },
  // The full guide is no longer a free download. This form gives the free
  // sample and lists people for the paid edition, so it must not carry the old
  // yab-guide-fall2026 tag, whose GHL email links to the removed PDF.
  "yab-guide-list": {
    tags: ["yab-guide-list", "website-signup"],
    source: "Website — Career Pathway Guide list",
    redirect: "/thanks-guide",
  },
  // Wants one email when the printed book opens (Feb 2, 2027). The page promises
  // only that, so it must not carry website-signup.
  // The site signs people up first so the team knows who is coming; the
  // thank-you page then sends them to Zoom for the link.
  "friday-zoom": {
    tags: ["friday-zoom"],
    source: "Website — Friday Zoom preview, 4pm",
    redirect: "/thanks-friday-zoom",
    note: "Signed up for the Friday 4pm Zoom preview",
    noteFields: { "Friday": "friday", "Interested in": "interest", "Question": "message" },
    task: (body) => `Friday Zoom sign-up: ${clean(body.friday, 60) || "next Friday"}`,
  },
  // A free seat at the Saturday open house. The page promises only the seat, so
  // it must not carry website-signup.
  "open-house": {
    tags: ["open-house"],
    source: "Website — Saturday open house",
    redirect: "/thanks-open-house",
    note: "RSVP for the free Saturday open house",
    noteFields: { "Saturday": "saturday", "People coming": "partySize", "Interested in": "interest" },
    task: (body) => `Open house RSVP: ${clean(body.saturday, 60) || "next Saturday"}`,
  },
  "yab-paper-waitlist": {
    tags: ["yab-paper-waitlist"],
    source: "Website — Your Aviation Blueprint paper copies",
    redirect: "/thanks-paper-book",
  },
  // One email when times and sign-ups for May 20 and 21, 2027 are set. The page
  // promises only that, so it must not carry website-signup.
  "lindbergh-100": {
    tags: ["lindbergh-100-interest"],
    source: "Website — Lindbergh 100th anniversary, May 2027",
    redirect: "/thanks-lindbergh-100",
  },
  // Requests from /offers. No payment is taken, and the page promises only a
  // reply, so it must not carry website-signup.
  "offer-request": {
    tags: ["offer-request"],
    source: "Website — Gifts, visits and sponsorships",
    redirect: "/thanks-offers",
    note: "Request from the offers page",
    task: (body) => `Reply: ${body.offer} request from the website`,
    noteFields: { "Would like": "offer", "Organization": "organization", "Message": "message" },
    offers: [
      "gift-certificate",
      "name-plaque",
      "simulator",
      "teacher-pack",
      "school-visit",
      "curriculum-license",
      "group-event",
      "fly-in-sponsor",
      "may-2027-sponsor",
      "sponsor-other",
      "vendor-table",
      "study-pack",
      "online-class",
      "gear",
      "membership",
    ],
  },
  // Classes sold on /sign-up. The seat request is saved first, so nobody is
  // lost if they stop at the payment page; the thank-you page then shows the
  // Pay now button or the Step Up steps. Prices and checkout links live in
  // course-signup.js. Keep the two course lists the same.
  "class-sign-up": {
    tags: ["class-sign-up"],
    source: "Website — Class sign-up",
    redirect: (body) => `/thanks-sign-up?class=${slug(body.course)}&pay=${slug(body.pay)}`,
    note: "Class sign-up from the website",
    noteFields: { "Class": "course", "Paying with": "pay", "Who is it for": "student", "Student age": "studentAge", "Message": "message" },
    picks: {
      course: { required: "Please choose a class.", tag: "class-", values: ["drone-full", "drone-1", "drone-2", "drone-3", "simulator", "tier-1", "tier-2", "tier-3", "tier-4", "ai-basics", "ai-one", "ai-two", "ai-both", "app-launch", "tutoring", "ground-school", "business-explorer", "business-builder", "money-skills", "business-launcher", "drone-business"] },
      pay: { required: "Please choose how you want to pay.", tag: "pay-", values: ["card", "payments", "step-up"] },
    },
    task: (body) => `Class sign-up: ${body.course}, paying with ${body.pay}`,
  },
  // Black History Month Fly-In, February 5 and 6, 2027. Volunteers, pilots,
  // sponsors, partners, donors and vendors all use /fly-in-signup. Each one is
  // also added to the sign-up spreadsheet when FLY_IN_SHEET_URL is set.
  "fly-in-signup": {
    tags: ["fly-in-2027"],
    source: "Website — Fly-In sign-up, February 2027",
    redirect: "/thanks-fly-in",
    note: "Black History Month Fly-In sign-up, February 5 and 6, 2027",
    noteFields: {
      "Helping as": "help", "Jobs": "jobs", "When": "when", "Age": "age", "Pilot can": "flying", "Aircraft": "aircraft",
      "Organization": "organization", "Sponsor level": "level", "Message": "message",
    },
    picks: {
      help: { required: "Please choose at least one way to help.", tag: "fly-in-", values: ["volunteer", "pilot", "sponsor", "partner", "donor", "vendor"] },
      when: { required: "Please choose Friday, Saturday or both.", tag: "fly-in-", values: ["friday", "saturday", "setup", "cleanup"] },
      jobs: { tag: "fly-in-job-", values: ["parking", "check-in", "welcome", "flight-signup", "ramp-escort", "ramp-safety", "simulator", "stem", "mentor", "breakfast", "vip-host", "auction", "photo", "tech", "timekeeper", "supplies", "setup", "cleanup", "station-lead", "floater"] },
    },
    task: (body) => `Fly-In sign-up: ${body.help.join(", ")} (${body.when.join(", ")})`,
    sheetUrl: "FLY_IN_SHEET_URL",
    closesAt: "2027-02-06T14:00:00-05:00",
    closedMessage: "Sign-ups for the 2027 Fly-In have closed. Please call 813-445-8889 if you would like to help next time.",
  },
  // Volunteers all year, from /join#volunteer. They share the Fly-In team's
  // spreadsheet, on their own tab.
  "volunteer-sign-up": {
    tags: ["volunteer-year-round"],
    source: "Website — Volunteer sign-up",
    redirect: "/thanks-volunteer",
    note: "Year-round volunteer sign-up",
    noteFields: { "Jobs": "needs", "When": "when", "Age": "age", "Organization": "organization", "Message": "message" },
    picks: {
      needs: { required: "Please choose at least one way to help.", tag: "volunteer-", values: ["ambassador", "saturdays", "events", "drones-stem", "aircraft-build", "mentor-teach", "web-social", "office", "fundraising", "organization"] },
    },
    task: (body) => `Volunteer sign-up: ${body.needs.join(", ")}`,
    sheetUrl: "FLY_IN_SHEET_URL",
    sheetTab: "Year-round volunteers",
  },
  "rte-preorder": {
    tags: ["rte-preorder-waitlist", "website-signup"],
    source: "Website — Ricky the Explorer pre-order",
    redirect: "/thanks-preorder",
  },
  "aerospace-interest": {
    tags: ["aerospace-2027-interest", "website-signup"],
    source: "Website — Aerospace Engineering Interest",
    redirect: "/thanks-aerospace",
  },
  "tpa-connect-waitlist": {
    tags: ["tpa-connect-waitlist", "website-signup"],
    source: "Website — TPA Career Connection Waitlist",
    redirect: "/thanks-tpa",
    note: "TPA Career Connection waitlist",
    noteFields: { "Main interest": "interest", "Heard about us from": "heard", "Notes": "notes" },
  },
  "dispatch": {
    tags: ["dispatch-newsletter", "website-signup"],
    source: "Website — Red Tail Dispatch Newsletter",
    redirect: null,
  },
  // Adults ask for themselves; for anyone under 18 the parent or guardian is
  // the contact. Both answers are fixed choices, so no child's details arrive.
  "career-mentoring": {
    tags: ["career-mentoring-request", "website-signup"],
    source: "Website — Career Mentoring",
    redirect: "/thanks-mentoring",
    note: "Career mentoring request",
    noteFields: { "Mentoring for": "mentoringFor", "Wants to": "careerGoal" },
    phoneIsEnough: true,
  },
  "sponsor-interest": {
    tags: ["sponsor-interest", "website-signup"],
    source: "Website — Sponsor Interest",
    redirect: "/sponsor-thank-you",
    note: "Sponsor interest",
    noteFields: { "Organization": "organization", "Would like to support": "interest" },
  },
  // The parent/guardian is the contact; the student's details travel as a
  // contact note so no GHL custom-field IDs are needed.
  "yaf-registration": {
    tags: ["yaf-registration-q1-2027", "website-signup"],
    source: "Website — YAF Wings of History Registration",
    redirect: null,
    note: "YAF Wings of History Q1 2027 — Student Registration",
    // Same moment the pages switch to the waitlist (yaf-status.js).
    closesAt: "2027-02-01T00:00:00-05:00",
    closedMessage: "Sign-ups for this class have closed. Please join the waitlist on the Youth Aircraft Factory page or call 813-445-8889.",
  },
  // Used once the class is full or sign-ups close. No payment is taken.
  "yaf-waitlist": {
    tags: ["yaf-waitlist", "website-signup"],
    source: "Website — YAF Waitlist",
    redirect: "/thanks-yaf-waitlist",
    note: "YAF waitlist",
    noteFields: { "Student age group": "studentAges" },
  },
  // A seat at the free info session. The parent/guardian is the contact; the
  // two plain answers below are saved as a note, so it works without scripts.
  "yaf-info-session": {
    tags: ["yaf-info-session-2027-01-02", "website-signup"],
    source: "Website — YAF Info Session, Jan 2, 2027",
    redirect: "/thanks-info-session",
    note: "YAF free info session — Saturday, January 2, 2027, 10am–12pm",
    noteFields: { "Student age group": "studentAges", "People coming": "partySize" },
    // Its tag emails the family the January 2 details, so stop taking
    // requests once the session is over (noon, Eastern time).
    closesAt: "2027-01-02T12:00:00-05:00",
    closedMessage: "The January 2 info session has ended. Please choose January 9 or call 813-445-8889.",
  },
  "yaf-info-session-jan-9": {
    tags: ["yaf-info-session-2027-01-09", "website-signup"],
    source: "Website — YAF Info Session, Jan 9, 2027",
    redirect: "/thanks-info-session",
    note: "YAF free info session — Saturday, January 9, 2027, 10am–12pm",
    noteFields: { "Student age group": "studentAges", "People coming": "partySize" },
    closesAt: "2027-01-09T12:00:00-05:00",
    closedMessage: "The January 9 info session has ended. Class starts January 16. Please call 813-445-8889 with any questions.",
  },
};

// Answers where only one tag can be true at a time. When a family registers
// again with a different answer, the old one comes off, so they are never in
// two payment workflows at once. Tags not listed here are never removed.
const ONE_OF = [
  ["payment-register-now", "payment-orientation-start", "payment-sufs"],
  ["sibling-yes", "sibling-no"],
  ["photo-release-full", "photo-release-limited", "photo-release-none"],
];

// Shared links end in ?from=<word>. Words on this list become a from-<word> tag,
// so the team can see which posts, calendars and partners bring people in.
const FROM = ["facebook", "instagram", "tiktok", "youtube", "linkedin", "nextdoor", "eventbrite", "google", "idealist", "email", "text", "flyer", "news", "aviation-calendar", "local-calendar", "school", "church", "partner"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(req, res, 405, "Method not allowed.");
  }

  const body = parseBody(req.body);
  const form = FORMS[body.form];
  if (!form) return fail(req, res, 400, "Unknown form.");

  // Honeypot. It is hidden from people and irresistible to bots; when it is
  // filled we answer exactly as we would on success so the bot learns nothing.
  const redirect = typeof form.redirect === "function" ? form.redirect(body) : form.redirect;
  if (body.company) return succeed(req, res, redirect);

  if (form.closesAt && Date.now() > Date.parse(form.closesAt)) {
    return fail(req, res, 410, form.closedMessage);
  }

  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim().replace(/[^0-9+\-() ]/g, "") || undefined;
  const hasPhone = (phone || "").replace(/\D/g, "").length >= 10;
  if (form.phoneIsEnough && !email && !hasPhone) {
    return fail(req, res, 400, "Please give us an email address or a phone number with the area code.");
  }
  if (!EMAIL_RE.test(email) && !(form.phoneIsEnough && !email)) {
    return fail(req, res, 400, "Please enter a valid email address.");
  }

  // COPPA: never store a child's own contact details. Enforced here rather
  // than in the browser so it holds even if the page script never runs.
  if (slug(body.ageBand) === "under-13") {
    return fail(req, res, 400,
      "Because you're under 13, we need a parent or guardian to sign up for you. Please ask them to fill this in with their own email.");
  }

  // Fixed-choice answers, one or many. Anything not on the list is dropped.
  const pickTags = [];
  for (const [field, pick] of Object.entries(form.picks || {})) {
    const chosen = [...new Set([].concat(body[field] || []).map(String))].filter((v) => pick.values.includes(v));
    if (pick.required && !chosen.length) return fail(req, res, 400, pick.required);
    body[field] = chosen;
    pickTags.push(...chosen.map((v) => pick.tag + v));
  }

  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) {
    // Never fail silently — a dropped lead is worse than a visible error.
    console.error("GHL not configured; lead not delivered", { form: body.form });
    return fail(req, res, 503, "Signup is temporarily unavailable.");
  }

  // Accept firstName/lastName sent separately (aerospace, tpa-connect) or
  // as a combined name field (yab-guide, ricky). Separate wins if present.
  let firstName, lastName;
  if (body.firstName || body.lastName) {
    firstName = String(body.firstName || "").trim();
    lastName = String(body.lastName || "").trim();
  } else {
    ({ firstName, lastName } = splitName(body.name));
  }

  // Extra fields arrive as tags so this works against any GHL sub-account
  // without requiring custom field IDs to be configured first.
  const tags = [...form.tags, ...pickTags];
  if (form.newsTags && body.news === "yes") tags.push(...form.newsTags);
  if (form.offers) {
    if (!form.offers.includes(body.offer)) return fail(req, res, 400, "Please choose what you would like.");
    tags.push(`offer-${body.offer}`);
  }
  const from = FROM.includes(body.from) ? body.from : undefined;
  if (from)         tags.push(`from-${from}`);
  if (body.role)    tags.push(`role-${slug(body.role)}`);
  if (body.ageBand) tags.push(`age-${slug(body.ageBand)}`);
  if (body.grade)   tags.push(`grade-${slug(body.grade)}`);
  if (body.orgType) tags.push(`org-${slug(body.orgType)}`);
  if (body.paymentOption) tags.push(`payment-${slug(body.paymentOption)}`);
  if (body.sibling)       tags.push(`sibling-${slug(body.sibling)}`);
  if (body.photoRelease)  tags.push(`photo-release-${slug(body.photoRelease)}`);

  const details = form.noteFields
    ? Object.fromEntries(Object.entries(form.noteFields).map(([label, field]) => [label, [].concat(body[field] ?? []).join(", ")]))
    : body.details;
  const note = form.note ? buildNote(form.note, details) : null;
  if (form.note && !note) return fail(req, res, 400, "Registration details are missing.");

  const headers = {
    Authorization: `Bearer ${token}`,
    Version: GHL_API_VERSION,
    "Content-Type": "application/json",
  };

  try {
    // No tags here: GHL's upsert replaces every tag already on the contact.
    // They are added in their own call below, which keeps the existing ones.
    const ghl = await fetch(GHL_ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify({
        locationId,
        email: email || undefined,
        // Left out when blank, so an email-only form can't clear a saved name.
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        name: [firstName, lastName].filter(Boolean).join(" ") || undefined,
        phone,
        address1: clean(body.address1, 200),
        city: clean(body.city, 100),
        state: clean(body.state, 50),
        postalCode: clean(body.postalCode, 20),
        source: form.source,
      }),
    });

    if (!ghl.ok) {
      const detail = await ghl.text();
      console.error("GHL rejected the contact", { status: ghl.status, detail });
      return fail(req, res, 502, "We could not complete your signup.");
    }

    const contactId = (await ghl.json().catch(() => ({})))?.contact?.id;
    if (!contactId) {
      console.error("GHL returned no contact id", { form: body.form });
      return fail(req, res, 502, "We could not complete your signup.");
    }

    const outdated = ONE_OF
      .filter((group) => group.some((tag) => tags.includes(tag)))
      .flat()
      .filter((tag) => !tags.includes(tag));
    if (outdated.length) {
      // GHL ignores tags the contact does not have.
      const removed = await fetch(GHL_TAGS_ENDPOINT(contactId), {
        method: "DELETE",
        headers,
        body: JSON.stringify({ tags: outdated }),
      });
      if (!removed.ok) {
        // Not worth losing the signup over; the new answer is still added.
        console.error("GHL outdated tags not removed", { form: body.form, contactId, status: removed.status });
      }
    }

    // The tags start the GHL workflow, so a signup without them is a lost one.
    const tagged = await fetch(GHL_TAGS_ENDPOINT(contactId), {
      method: "POST",
      headers,
      body: JSON.stringify({ tags }),
    });
    if (!tagged.ok) {
      console.error("GHL tags not added", { form: body.form, contactId, status: tagged.status });
      return fail(req, res, 502, "We could not complete your signup.");
    }

    if (note) {
      const saved = await fetch(GHL_NOTES_ENDPOINT(contactId), {
        method: "POST",
        headers,
        body: JSON.stringify({ body: note }),
      });
      if (!saved.ok) {
        // The contact exists but the student's details do not — tell the
        // family to call rather than let a registration go half-recorded.
        console.error("GHL note not saved", { form: body.form, contactId, status: saved.status });
        return fail(req, res, 502, "We saved your contact details but could not finish the registration. Please call 813-445-8889 so we can complete it.");
      }
    }

    // A to-do in GoHighLevel, due tomorrow, so nobody is missed. The visitor's
    // details are already saved, so a failure here is only logged.
    if (form.task) {
      try {
        const task = await fetch(GHL_TASKS_ENDPOINT(contactId), {
          method: "POST",
          headers,
          body: JSON.stringify({
            title: form.task(body),
            body: note,
            dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            completed: false,
          }),
        });
        if (!task.ok) console.error("GHL task not created", { form: body.form, contactId, status: task.status });
      } catch (err) {
        console.error("GHL task not created", err);
      }
    }

    // One row in the team's spreadsheet. GoHighLevel already has the sign-up,
    // so a failure here is only logged.
    const sheetUrl = form.sheetUrl && process.env[form.sheetUrl];
    if (sheetUrl) {
      try {
        const row = await fetch(sheetUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ "First name": firstName, "Last name": lastName, Email: email, Phone: phone, ...details, "Found us on": from, Tab: form.sheetTab }),
          signal: AbortSignal.timeout(8000),
        });
        if (!row.ok || (await row.text()).trim() !== "ok") console.error("Sheet row not added", { form: body.form, contactId, status: row.status });
      } catch (err) {
        console.error("Sheet row not added", { form: body.form, contactId, reason: err.name });
      }
    }

    return succeed(req, res, redirect);
  } catch (err) {
    console.error("GHL request failed", err);
    return fail(req, res, 502, "We could not complete your signup.");
  }
};

// The form works with or without JavaScript. Scripted submits want JSON so
// they can show an inline error; a plain HTML form submit needs a redirect.
function succeed(req, res, redirect) {
  if (String(req.headers["content-type"] || "").includes("application/json")) {
    return res.status(200).json({ ok: true, redirect });
  }
  res.setHeader("Location", redirect);
  return res.status(303).end();
}

// Same split for errors: scripted submits get JSON for the inline message, a
// plain form submit gets a readable page instead of raw JSON.
function fail(req, res, status, message) {
  if (String(req.headers["content-type"] || "").includes("application/json")) {
    return res.status(status).json({ error: message });
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  return res.status(status).send(
    '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
    '<meta name="robots" content="noindex"><title>Signup problem — Mission Aviation Academy</title></head>' +
    '<body style="font-family:Arial,sans-serif;max-width:560px;margin:4rem auto;padding:0 1rem;color:#0D2240;line-height:1.6">' +
    "<h1>We couldn't complete your signup.</h1><p>" + escapeHtml(message) + "</p>" +
    '<p><a href="javascript:history.back()">← Go back and try again</a> · ' +
    '<a href="mailto:admissions@missionaviationacademy.org">admissions@missionaviationacademy.org</a> · ' +
    '<a href="tel:8134458889">813-445-8889</a></p></body></html>'
  );
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function parseBody(raw) {
  if (!raw) return {};
  if (typeof raw !== "string") return raw;
  try { return JSON.parse(raw); } catch { return {}; }
}

// "Ricardo Foster" -> first "Ricardo", last "Foster". A single word is a
// first name; anything past the second word stays with the surname.
function splitName(value) {
  const parts = String(value || "").trim().split(/\s+/).filter(Boolean);
  return { firstName: parts[0] || "", lastName: parts.slice(1).join(" ") };
}

// Trimmed, length-capped string, or undefined so GHL leaves the field alone.
function clean(value, max) {
  const text = String(value || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return text ? text.slice(0, max) : undefined;
}

// Flattens { "Label": "value" } into a plain-text note, capped in size.
function buildNote(title, details) {
  if (!details || typeof details !== "object") return null;
  const lines = Object.entries(details)
    .slice(0, 80)
    .map(([k, v]) => `${clean(k, 80) || "Field"}: ${String(v ?? "").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, 1000) || "—"}`);
  if (!lines.length) return null;
  return `${title}\n\n${lines.join("\n")}`.slice(0, 20000);
}

function slug(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
