#!/usr/bin/env python3
"""MAA comprehensive site audit per CLAUDE.md spec."""

import os, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# --- config ---
SKIP_EIN = {"404.html", "admissions-thank-you.html", "co-op-thank-you.html",
            "family-enrollment-thank-you.html", "sponsor-thank-you.html",
            "thanks-aerospace.html", "thanks-arc.html", "thanks-guide.html",
            "thanks-preorder.html", "thanks-tpa.html", "thanks-info-session.html", "thanks-yaf-waitlist.html"}
SKIP_NAV = {"404.html", "admissions-thank-you.html", "co-op-thank-you.html",
            "family-enrollment-thank-you.html", "sponsor-thank-you.html",
            "thanks-aerospace.html", "thanks-arc.html", "thanks-guide.html",
            "thanks-preorder.html", "thanks-tpa.html", "thanks-info-session.html", "thanks-yaf-waitlist.html",
            "takeflightwithus/index.html",  # standalone
            "bhm2027/index.html",           # standalone event page
            "quiz/index.html", "quiz/day3.html",
            # children's games: no site menu or outside requests, on purpose
            "games/periscope-pilot/index.html", "games/cap-match/index.html", "games/glider-lab/index.html",
            "games/drone-scout/index.html", "games/flight-passport/index.html", "games/career-compass/index.html", "games/red-tail-escort/index.html", "games/red-tail-mission/index.html", "games/follow-the-spirit/index.html",
            "games/prompt-pilot/index.html", "games/check-the-numbers/index.html",
            "guide/your-first-60-days/index.html"}
REDIRECT_ONLY = {"donate.html", "takeflightwithus/index.html"}  # pure meta-refresh redirects, skip all content checks

findings = {"HIGH": [], "MEDIUM": [], "LOW": [], "INFO": []}

def add(level, page, msg):
    findings[level].append(f"{page}: {msg}")

# --- gather HTML files ---
html_files = []
for p in sorted(ROOT.rglob("*.html")):
    rel = str(p.relative_to(ROOT))
    html_files.append((rel, p.read_text(errors="replace")))

# --- 1. maa-nav.js hrefs vs files ---
nav_js = (ROOT / "maa-nav.js").read_text()
nav_hrefs = re.findall(r"href:\s*'(/[^']+)'", nav_js)
for href in nav_hrefs:
    path = href.split("#")[0].lstrip("/")  # strip anchor fragments
    if not path:
        continue
    candidates = [ROOT / (path + ".html"), ROOT / path / "index.html"]
    if not any(c.exists() for c in candidates):
        add("HIGH", "maa-nav.js", f"href '{href}' has no matching file → live 404")

# --- 2. sitemap vs files ---
sitemap = (ROOT / "sitemap.xml").read_text()
sitemap_locs = re.findall(r"<loc>https://(?:www\.)?missionaviationacademy\.org/([^<]*)</loc>", sitemap)
sitemap_paths = set(loc.rstrip("/") for loc in sitemap_locs)

PUBLIC_SKIP_SITEMAP = {
    "404", "admissions-thank-you", "co-op-thank-you",
    "family-enrollment-thank-you", "sponsor-thank-you",
    "thanks-aerospace", "thanks-arc", "thanks-guide", "thanks-preorder", "thanks-tpa", "thanks-info-session", "thanks-yaf-waitlist", "thanks-mentoring", "thanks-drone-downloads", "thanks-paper-book", "thanks-lindbergh-100", "thanks-offers", "thanks-friday-zoom", "thanks-sign-up", "thanks-fly-in", "thanks-volunteer", "thanks-open-house",
    "catalog", "remember",  # kept out of search with noindex
    "partner-intake", "sponsor-intake",
    "index",          # homepage is in sitemap as bare /
    "takeflightwithus",  # standalone event page, not in main sitemap
    "donate",         # redirect-only
    "quiz/index", "quiz/day3",  # quiz pages
}

for rel, content in html_files:
    slug = rel.replace(".html","").replace("/index","")
    if slug in PUBLIC_SKIP_SITEMAP:
        continue
    if slug in sitemap_paths or slug + "/" in sitemap_paths or slug.lstrip("/") in sitemap_paths:
        continue
    # check if sitemap has it with trailing slash variation
    slug_bare = slug.lstrip("/")
    if slug_bare in sitemap_paths or slug_bare.rstrip("/") in sitemap_paths:
        continue
    add("LOW", rel, f"not in sitemap.xml (slug='{slug_bare}')")

# --- 3. maa-nav.js presence ---
for rel, content in html_files:
    if rel in SKIP_NAV or rel in REDIRECT_ONLY:
        continue
    if "maa-nav.js" not in content:
        add("HIGH", rel, "missing <script src=\"/maa-nav.js\">")

# --- 4. EIN in footer ---
for rel, content in html_files:
    fname = rel.split("/")[-1]
    if fname in SKIP_EIN or rel in SKIP_EIN or rel in REDIRECT_ONLY:
        continue
    if "85-1110607" not in content:
        add("HIGH", rel, "missing EIN 85-1110607 in footer")
    elif "501(c)(3)" not in content:
        add("MEDIUM", rel, "missing 501(c)(3) text in footer")

# --- 5. Dead nav CSS ---
for rel, content in html_files:
    if re.search(r'(?<![.\w-])nav\s*\{', content):  # nav{} but not .foo-nav{}
        # allow standalone pages
        if rel not in {"bhm2027/index.html", "takeflightwithus/index.html",
                       "quiz/index.html", "quiz/day3.html"}:
            add("MEDIUM", rel, "has 'nav { }' CSS block — conflicts with maa-nav.js injected element")
    if ".maa-site-nav" in content or ".site-nav" in content:
        add("MEDIUM", rel, "has retired .maa-site-nav / .site-nav CSS class")
    if 'maa-nav.css' in content:
        add("MEDIUM", rel, "links retired maa-nav.css")

# --- 6. Meta description ---
for rel, content in html_files:
    fname = rel.split("/")[-1]
    if fname in SKIP_EIN or rel in REDIRECT_ONLY:
        continue
    if '<meta name="description"' not in content and "<meta name='description'" not in content:
        add("MEDIUM", rel, "missing <meta name=\"description\">")

# --- 7. Hard-stop content checks ---
for rel, content in html_files:
    # Phone number
    if "8134458899" in content or "445-8899" in content:
        add("HIGH", rel, "WRONG phone number 8899 found (should be 8889)")
    # Address typo
    if "4651 Birdsong" in content:
        add("HIGH", rel, "WRONG address 4651 Birdsong (should be 4661 for parking)")
    # Calendly slug must not change
    if "calendly.com" in content:
        if "admissions-missionaviationacademy/new-meeting" not in content:
            add("HIGH", rel, "Calendly URL present but slug may be wrong")
    # API key hardcoded
    if "sk-ant-" in content:
        add("HIGH", rel, "HARDCODED API KEY detected")

# --- 8. Canonical tag ---
for rel, content in html_files:
    fname = rel.split("/")[-1]
    if fname in SKIP_EIN or rel in {"404.html"}:
        continue
    if 'rel="canonical"' not in content and "rel='canonical'" not in content:
        add("MEDIUM", rel, "missing canonical tag")

# --- 9. Pictures, video and share images that are missing ---
for rel, content in html_files:
    refs = re.findall(r'(?:src|poster|data-src)="(/[^"?#]+\.(?:jpe?g|png|webp|svg|mp4|gif))', content)
    refs += re.findall(r'missionaviationacademy\.org(/images/[^"?#]+\.(?:jpe?g|png|webp))', content)
    for r in sorted(set(refs)):
        if not (ROOT / r.lstrip("/")).exists():
            add("HIGH", rel, f"missing file {r}")

# --- print report ---
print("\n" + "="*60)
print("MAA SITE AUDIT REPORT")
print("="*60)

total = sum(len(v) for v in findings.values())
crits = len(findings["HIGH"])
meds = len(findings["MEDIUM"])
lows = len(findings["LOW"])

for level in ["HIGH", "MEDIUM", "LOW", "INFO"]:
    items = findings[level]
    if not items:
        continue
    icon = {"HIGH":"🔴","MEDIUM":"🟡","LOW":"🟢","INFO":"ℹ️"}[level]
    print(f"\n{icon} {level} ({len(items)})")
    for i in items:
        print(f"  • {i}")

print(f"\n{'='*60}")
print(f"SUMMARY: {crits} HIGH  |  {meds} MEDIUM  |  {lows} LOW  |  {total} total")
if crits == 0 and meds == 0:
    print("✅ AUDIT PASSED — ready to commit")
elif crits == 0:
    print("⚠️  No CRITs, review MEDs before committing")
else:
    print("❌ AUDIT FAILED — fix all HIGH before committing")
print("="*60)
