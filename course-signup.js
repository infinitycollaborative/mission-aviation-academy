/* Classes sold on /sign-up and /thanks-sign-up. Each row: name, price, Flight Circle
   checkout number (blank = we send the payment link), and Step Up ("yes" = on our list
   now, "soon" = being added). Add or remove a class here, in sign-up.html and in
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
  'ai-one': ["Build Apps With AI, Part 1 or Part 2", "$450", "", "yes"],
  'ai-both': ["Build Apps With AI, both parts", "$825", "", "yes"],
  'tutoring': ["Tutoring", "$90 to $100 an hour", "", "yes"],
  'ground-school': ["Private Pilot Ground School, online", "$2,400 or 3 payments of $800", "4000015434", "soon"],
  'business-explorer': ["Business Explorer, ages 12 to 14", "$960 or 2 payments of $480", "", "soon"],
  'business-builder': ["Business Builder, ages 15 to 17", "$1,440 or 2 payments of $720", "", "soon"],
  'money-skills': ["Money Skills, ages 16 to 18", "$800 or 2 payments of $400", "", "soon"],
  'business-launcher': ["Business Launcher, ages 16 to 18", "$1,920 or 4 payments of $480", "", "soon"],
  'drone-business': ["Drone Business, one course from DB101 to DB108", "$450", "", "soon"]
};
window.MAA_CHECKOUT = 'https://www.flightcircle.com/shop/f2ef4eacb717/';
