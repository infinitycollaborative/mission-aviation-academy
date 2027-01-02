/* Classes sold on /sign-up and /thanks-sign-up. Each row: name, price, pay-in-full
   checkout (a Flight Circle number, a full GoHighLevel link, or blank = we send the
   payment link), Step Up ("yes" = on our list now, "soon" = being added, "no" = not on
   our list), and, if there is one, the pay-in-parts GoHighLevel link. Add or remove a class here, in sign-up.html and in
   api/lead.js together. Prices must match /courses-and-fees. */
window.MAA_CLASSES = {
  'drone-full': ["Part 107 drone course, all 3 phases", "$2,500", "4000039660", "yes"],
  'drone-1': ["Drone Phase 1, ground school", "$800", "4000038502", "yes"],
  'drone-2': ["Drone Phase 2, test preparation", "$450", "4000039658", "yes"],
  'drone-3': ["Drone Phase 3, flight training", "$1,650", "", "yes"],
  'simulator': ["Flight simulator course, 26 sessions", "$3,395 or 4 payments of $848.75", "4000015432", "yes"],
  'tier-1': ["Enrichment Tier 1, 2 sessions a month", "$99 a month", "4000033409", "yes"],
  'tier-2': ["Enrichment Tier 2, 4 sessions a month", "$149 a month", "4000033410", "yes"],
  'tier-3': ["Enrichment Tier 3, 6 sessions a month", "$199 a month", "4000033411", "yes"],
  'tier-4': ["Enrichment Tier 4, 8 sessions a month", "$249 a month", "4000033412", "yes"],
  'ai-basics': ["AI Basics", "$360 or 2 payments of $180", "https://link.fastpaydirect.com/payment-link/6b386cc4a17ab0498e05b4b0", "no", "https://link.fastpaydirect.com/payment-link/6b386b18a17ab0498e05b4ad"],
  'ai-one': ["Build Apps With AI, Part 1", "$450", "https://link.fastpaydirect.com/payment-link/6b386d342904a980b888d852", "yes"],
  'ai-two': ["Build Apps With AI, Part 2", "$450", "https://link.fastpaydirect.com/payment-link/6b386d56a17ab0498e05b4b4", "yes"],
  'ai-both': ["Build Apps With AI, both parts", "$825", "https://link.fastpaydirect.com/payment-link/6b386d0fa17ab0498e05b4b3", "yes"],
  'app-launch': ["App Launch", "$450 or 2 payments of $225", "https://link.fastpaydirect.com/payment-link/6b386ceda17ab0498e05b4b2", "no", "https://link.fastpaydirect.com/payment-link/6b386e0ca17ab0498e05b4ba"],
  'tutoring': ["Tutoring", "$90 to $100 an hour", "", "yes"],
  'ground-school': ["Private Pilot Ground School, online", "$2,400 or 3 payments of $800", "4000015434", "soon"],
  'business-explorer': ["Business Explorer, ages 12 to 14", "$960 or 2 payments of $480", "", "soon"],
  'business-builder': ["Business Builder, ages 15 to 17", "$1,440 or 2 payments of $720", "", "soon"],
  'money-skills': ["Money Skills, ages 16 to 18", "$800 or 2 payments of $400", "", "soon"],
  'business-launcher': ["Business Launcher, ages 16 to 18", "$1,920 or 4 payments of $480", "", "soon"],
  'drone-business': ["Drone Business, one course from DB101 to DB108", "$450", "", "soon"]
};
window.MAA_CHECKOUT = 'https://www.flightcircle.com/shop/f2ef4eacb717/';
