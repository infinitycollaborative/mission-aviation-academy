// maa-nav.js — Mission Aviation Academy shared navigation
// Usage: <script src="/maa-nav.js"></script> in every page <head>
// Injects full nav with dropdowns + mobile hamburger automatically

// A link to a folded part of a page opens it
(function () {
  function openFold() {
    let t = null;
    try { t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
    if (!t) return;
    let d = t.closest('details'), moved = false;
    while (d) { if (!d.open) { d.open = true; moved = true; } d = d.parentElement.closest('details'); }
    if (moved) t.scrollIntoView();
  }
  document.addEventListener('DOMContentLoaded', openFold);
  addEventListener('hashchange', openFold);
})();

// Visit counts (see count.js)
(function () {
  const s = document.createElement('script');
  s.src = '/count.js';
  document.head.appendChild(s);
})();

(function () {
  const CSS = `
    /* One look on every page: Georgia headlines, Inter text, one button shape.
       A page with its own design opts out with <html data-own-look>. */
    @font-face{font-family:Inter;src:url(/fonts/inter.woff2) format('woff2');font-weight:100 900;font-display:swap}
    html:not([data-own-look]) body,
    html:not([data-own-look]) body :is(p,li,a,span,div,td,th,dt,dd,label,input,select,textarea,button,summary,small,strong,figcaption,h3,h4,h5,h6):not([style*="Georgia"]){font-family:Inter,'Helvetica Neue',Arial,sans-serif!important}
    html body :is(h1,h2,.section-title,.section-h,.film-cap h3):not(#x),html body :is(h1,h2,.section-title,.section-h) :is(span,a,em,strong):not(#x){font-family:Georgia,'Times New Roman',serif!important;font-weight:700;letter-spacing:0;line-height:1.18}
    html:not([data-own-look]) body :is(a,button):is([class*="btn"],[class*="-cta"],.cta,.go,.cf-go,.ph-go,.big):not([class*="maa-"],.fb-nav-btn,.fb-cta,.copy-btn){border-radius:8px!important;text-transform:none!important;letter-spacing:0!important;font-weight:700!important;font-size:16px!important;line-height:1.3!important;padding:13px 22px!important}
    html:not([data-own-look]) body :is(a,button):is(.btn-red-hero,.btn-sky,.btn-hero-primary,.btn-tool-primary,.cta-gold):not(#x){background:#C9A227!important;color:#0D2240!important;border-color:#C9A227!important}
    html:not([data-own-look]) body :is(a,button):is(.path-cta,.p-btn,.s-btn,.btn-red,.btn-red-sm,.btn-green,.btn-green-sm):not(#x){background:#0D2240!important;color:#fff!important;border-color:#0D2240!important}
    html body :is(a[href^="mailto"],.cta,.go,[class*="btn"]){overflow-wrap:anywhere}
    html body a.maa-quiet{display:inline-block;padding:12px 0;margin-right:22px;color:#fff;font-size:16px;font-weight:700;text-decoration:underline;text-underline-offset:4px}
    html body .maa-reels{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:22px 0 8px}
    html body .maa-reels>a{display:block;overflow:hidden;background:#fff;border:1px solid #d5dbe5;border-top:4px solid #C9A227;border-radius:10px;color:#0D2240;text-decoration:none}
    html body .maa-reels img{display:block;width:100%;height:auto;margin:0;border-radius:0}
    html body .maa-reel-in{display:block;padding:14px 18px 18px}
    html body .maa-reels small{display:block;font-size:15px;color:#4b5563}
    html body .maa-reels b{display:block;margin:4px 0 8px;font-size:19px;line-height:1.3;text-decoration:underline;text-underline-offset:3px}
    html body .maa-reel-in span{display:block;font-size:16px;line-height:1.5;color:#1f2937}
    html body .maa-reels-all{margin:12px 0 0;font-size:16px;color:#374151}
    html body .maa-reels-all a{color:#0D2240;font-weight:700}
    @media(max-width:800px){html body .maa-reels{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px}html body .maa-reels>a{flex:0 0 82%;scroll-snap-align:start}}
    html body .maa-news{box-sizing:border-box;max-width:760px;margin:32px auto;padding:20px 24px;background:#fff;border-left:4px solid #C9A227;border-radius:0 10px 10px 0;box-shadow:0 1px 8px rgba(13,34,64,.14);text-align:left}
    html body .maa-news blockquote{margin:0 0 10px;padding:0;border:0;background:none;color:#0D2240;font-size:20px;line-height:1.45;font-weight:600;font-style:normal}
    html body .maa-news figcaption{margin:0;color:#374151;font-size:15px;line-height:1.6}
    html body .maa-news a{display:inline-block;padding:4px 0;color:#0D2240;font-weight:700;text-decoration:underline;text-underline-offset:3px}
    @media(max-width:800px){html body>.maa-news,html body>main>.maa-news{margin:28px 20px}}
    html body .maa-rating{margin:10px 0 0;padding:0;max-width:none}
    html body .maa-rating a{display:inline-block;padding:10px 0;color:#fff;font-size:16px;font-weight:700;text-decoration:underline;text-underline-offset:4px}
    html body .maa-rating span{color:#E5C158;font-size:20px;line-height:1}
    .maa-skip{position:fixed;left:12px;top:-80px;z-index:10001;background:#C9A227;color:#0D2240;font:700 16px/1 Arial,sans-serif;padding:14px 18px;border-radius:0 0 6px 6px}
    .maa-skip:focus{top:0}
    @media(max-width:640px){
      html table.maa-stack,html .maa-stack tbody,html .maa-stack tr,html .maa-stack td{display:block;width:auto;min-width:0;white-space:normal;text-align:left}
      html .maa-stack tr.maa-heads{display:none}
      html .maa-stack tr{padding:10px 4px;border-bottom:1px solid rgba(138,110,27,.45)}
      html .maa-stack td{border:0;padding:4px 10px}
      html .maa-stack td[data-l]::before{content:attr(data-l) ": ";font-weight:700}
    }
    .maa-more{margin:14px 0;border:1px solid rgba(138,110,27,.45);border-radius:8px}
    .maa-more>summary{cursor:pointer;box-sizing:border-box;min-height:48px;margin:0;padding:12px 16px;font-size:16px;font-weight:700;line-height:1.35}
    .maa-more[open]>summary{border-bottom:1px solid rgba(138,110,27,.3)}
    .maa-more>div{padding:16px}

#maa-nav-global {
  position: sticky; top: 0; z-index: 999;
  background: #0D2240; border-bottom: 3px solid #C9A227;
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
}
#maa-nav-inner {
  max-width: 1140px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; height: 64px; gap: 8px;
}
.maa-nav-logo {
  color: #C9A227; font-weight: 800; font-size: 15px;
  text-decoration: none; letter-spacing: 0.04em; white-space: nowrap; flex-shrink: 0;
  display: flex; align-items: center; gap: 10px;
}
.maa-nav-logo img {
  height: 42px; width: auto; background: #fff; border-radius: 5px; padding: 3px 5px; display: block;
}
.maa-nav-links {
  display: flex !important; align-items: center; gap: 2px !important; flex: 1; justify-content: center;
  position: static !important; background: transparent !important;
  top: auto !important; left: auto !important; right: auto !important;
  flex-direction: row !important; padding: 0 !important;
  box-shadow: none !important; border-top: none !important;
  list-style: none; z-index: auto !important;
}
.maa-nav-item { position: relative; }
.maa-nav-link {
  color: rgba(255,255,255,0.65); font-size: 13px !important; font-weight: 600;
  padding: 6px 11px; border-radius: 5px; text-decoration: none;
  cursor: pointer; display: flex; align-items: center; gap: 4px;
  background: transparent; border: none; font-family: inherit;
  transition: color 0.15s, background 0.15s; white-space: nowrap;
}
.maa-nav-link:hover, .maa-nav-link.active {
  color: #C9A227; background: rgba(201,162,39,0.08);
}
.maa-nav-arrow {
  font-size: 9px; opacity: 0.6; transition: transform 0.2s;
  display: inline-block;
}
.maa-nav-item.open .maa-nav-arrow { transform: rotate(180deg); }
.maa-nav-dropdown {
  position: absolute; top: calc(100% + 8px); left: 0;
  min-width: 210px; background: #0D2240;
  border: 1px solid rgba(201,162,39,0.2);
  border-radius: 8px; padding: 6px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.5);
  opacity: 0; visibility: hidden; pointer-events: none;
  transform: translateY(-6px); transition: all 0.18s ease;
  z-index: 1000;
}
.maa-nav-item.open .maa-nav-dropdown {
  opacity: 1; visibility: visible; pointer-events: all; transform: translateY(0);
}
.maa-nav-dd-link {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 12px; border-radius: 5px;
  color: rgba(255,255,255,0.75); font-size: 12.5px; font-weight: 500;
  text-decoration: none; transition: background 0.12s, color 0.12s;
  gap: 8px;
}
.maa-nav-dd-link:hover { background: rgba(201,162,39,0.1); color: #C9A227; }
.maa-nav-dd-badge {
  font-size: 9px; font-weight: 700; letter-spacing: 1px;
  padding: 2px 6px; border-radius: 3px; flex-shrink: 0;
}
.maa-nav-dd-sep {
  height: 1px; background: rgba(201,162,39,0.12); margin: 4px 6px;
}
.maa-nav-cta {
  background: #C9A227; color: #0D2240; font-size: 12px; font-weight: 800;
  padding: 9px 16px; border-radius: 6px; text-decoration: none;
  white-space: nowrap; flex-shrink: 0; letter-spacing: 0.03em;
  transition: opacity 0.15s;
}
.maa-nav-cta:hover { opacity: 0.88; }
#maa-hamburger {
  display: none; flex-direction: column; gap: 5px;
  cursor: pointer; padding: 8px; background: none; border: none;
}
#maa-hamburger span {
  display: block; width: 22px; height: 2px;
  background: rgba(255,255,255,0.8); border-radius: 2px;
  transition: all 0.25s;
}
#maa-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
#maa-hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
#maa-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
#maa-mobile-menu {
  display: none; background: #0D2240; border-top: 1px solid rgba(201,162,39,0.15);
  padding: 12px 16px 20px;
  max-height: calc(100vh - 67px); max-height: calc(100dvh - 67px);
  overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
}
#maa-mobile-menu.open { display: block; }
.maa-mobile-section-label {
  font-size: 10px; font-weight: 700; letter-spacing: 2px; color: #C9A227;
  padding: 12px 8px 4px; text-transform: uppercase;
}
.maa-mobile-link {
  display: block; color: rgba(255,255,255,0.75); font-size: 13.5px; font-weight: 500;
  padding: 9px 8px; border-radius: 5px; text-decoration: none;
  transition: background 0.12s;
}
.maa-mobile-link:hover { background: rgba(201,162,39,0.08); color: #C9A227; }
.maa-mobile-cta {
  display: block; text-align: center; background: #C9A227; color: #0D2240;
  font-weight: 800; font-size: 14px; padding: 13px 20px; border-radius: 7px;
  text-decoration: none; margin-top: 14px;
}
@media (max-width: 820px) {
  .maa-nav-links, .maa-nav-cta { display: none !important; }
  #maa-hamburger { display: flex !important; flex-shrink: 0; margin-right: -8px; }
  #maa-nav-inner { padding: 0 16px; }
  .maa-nav-logo { min-width: 0; flex-shrink: 1; }
  .maa-nav-logo img { flex-shrink: 0; }
}
@media (max-width: 460px) {
  .maa-nav-logo { white-space: normal; font-size: 14px; line-height: 1.2; letter-spacing: 0.02em; }
}
`;

  const DRONE_NEXT = (() => {
    const starts = ['2027-01-04','2027-02-15','2027-04-05','2027-05-17','2027-07-05','2027-08-16','2027-10-04','2027-11-15','2028-01-03'];
    const d = new Date(), pad = n => String(n).padStart(2,'0');
    const today = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    const next = starts.find(s => s >= today);
    if (!next) return 'Enroll';
    const [y,m,day] = next.split('-').map(Number);
    return new Date(y,m-1,day).toLocaleDateString('en-US',{month:'short',day:'numeric'});
  })();

  const NAV_DATA = [
    {
      label: 'Programs', items: [
        { href: '/saturday',        label: 'Saturday Open House',      badge: 'Free',    badgeColor: '#1A5C2A' },
        { href: '/programs',        label: 'All Programs' },
        { href: '/sign-up',          label: 'Sign Up for a Class' },
        { href: '/courses-and-fees', label: 'Courses & Fees' },
        { href: '/scholarships',    label: 'Scholarships & SUFS' },
        { href: '/sufs',             label: 'SUFS Calculator',            badge: 'FREE', badgeColor: '#16a34a' },
        { sep: true },
        { href: '/discovery-flight',label: 'Book a Discovery Flight' },
        { href: '/aviation-scholarships-tampa-bay', label: 'Aviation Scholarships' },
        { href: '/ground-school',   label: 'Ground School' },
        { href: '/drone',           label: 'Drone Training (Part 107)', badge: DRONE_NEXT, badgeColor: '#8B0000' },
        { href: '/ai-courses',      label: 'All AI Classes',          badge: 'New',     badgeColor: '#8B6A00' },
        { href: '/ai-innovation',   label: 'AI Innovation Class',     badge: 'New',     badgeColor: '#8B6A00' },
        { href: '/jrotc',           label: 'JROTC Partnership' },
        { href: '/youth-aircraft-factory', label: 'Youth Aircraft Factory', badge: 'Enroll', badgeColor: '#8B0000' },
      ]
    },
    {
      label: 'Career', items: [
        { href: '/career',           label: 'Career Mentoring',        badge: 'New',     badgeColor: '#8B6A00' },
        { sep: true },
        { href: '/store',            label: 'Book Store',              badge: 'Out now', badgeColor: '#8B6A00' },
        { href: '/yab',              label: 'Your Aviation Blueprint' },
        { href: '/ricky',            label: 'Ricky the Explorer' },
        { href: '/books',            label: 'All Books' },
        { sep: true },
        { href: '/join',             label: 'Join Our Team',              badge: 'Hiring', badgeColor: '#8B0000' },
        { href: '/join#volunteer',   label: 'Volunteer With Us' },
        { href: '/join#ambassador',     label: 'Become an Ambassador' },
        { sep: true },
        { href: '/tuskegee',         label: 'Tuskegee Airmen Legacy' },
      ]
    },
    {
      label: 'Partners', items: [
        { href: '/partners',         label: 'Partners & Bulk Orders' },
        { href: '/offers',           label: 'Gifts, Visits & Sponsorships', badge: 'New', badgeColor: '#8B6A00' },
        { href: '/enroll',           label: 'Enroll / Co-Op Partner' },
        { href: '/apprenticeship',   label: 'Hire a Drone Apprentice' },
        { href: '/tpa-connect',      label: 'TPA Career Connection' },
        { sep: true },
        { href: '/support',          label: 'Donate / Support',         badge: 'Give',   badgeColor: '#1A5C2A' },
      ]
    },
    {
      label: 'Media', items: [
        { href: '/press',            label: 'Press & Media' },
        { href: '/community',        label: 'Community & Events' },
        { href: '/stories',          label: 'Student Stories' },
        { href: '/tour',             label: 'Tour Schedule' },
        { href: '/bhm2027',          label: 'BHM 2027 Fly-In', badge: 'FEB', badgeColor: '#8B0000' },
        { href: '/fly-in-signup',    label: 'Fly-In: Volunteer or Sponsor' },
        { href: '/lindbergh-100',    label: 'Lindbergh 100', badge: 'MAY', badgeColor: '#1A7A8A' },
      ]
    },
    { label: 'About', href: '/about' },
  ];

  // Detect current page for active state
  function isActive(href) {
    if (!href) return false;
    const path = window.location.pathname;
    return path === href || (href !== '/' && path.startsWith(href));
  }

  function buildDesktopNav() {
    return NAV_DATA.map(item => {
      if (item.href) {
        return `<a class="maa-nav-link${isActive(item.href) ? ' active' : ''}" href="${item.href}">${item.label}</a>`;
      }
      const active = item.items.some(i => i.href && isActive(i.href));
      const ddLinks = item.items.map(i => {
        if (i.sep) return '<div class="maa-nav-dd-sep"></div>';
        const badge = i.badge ? `<span class="maa-nav-dd-badge" style="background:${i.badgeColor||'#333'};color:#fff">${i.badge}</span>` : '';
        return `<a class="maa-nav-dd-link" href="${i.href}">${i.label}${badge}</a>`;
      }).join('');
      return `<div class="maa-nav-item" data-dropdown>
        <button class="maa-nav-link${active ? ' active' : ''}" aria-expanded="false">${item.label}<span class="maa-nav-arrow">▾</span></button>
        <div class="maa-nav-dropdown">${ddLinks}</div>
      </div>`;
    }).join('');
  }

  function buildMobileNav() {
    return NAV_DATA.map(item => {
      if (item.href) {
        return `<a class="maa-mobile-link" href="${item.href}">${item.label}</a>`;
      }
      const links = item.items.filter(i => !i.sep).map(i =>
        `<a class="maa-mobile-link" href="${i.href}" style="padding-left:20px">${i.label}</a>`
      ).join('');
      return `<div class="maa-mobile-section-label">${item.label}</div>${links}`;
    }).join('');
  }

  function inject() {
    // Inject styles
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    // Remove any existing site nav so we don't duplicate
    const existingNav = document.querySelector('nav.site-nav, nav#maa-nav-global, nav[class*="site-nav"]');
    if (existingNav) existingNav.remove();

    // Build nav HTML
    const nav = document.createElement('div');
    nav.id = 'maa-nav-global';
    nav.innerHTML = `
      <div id="maa-nav-inner">
        <a class="maa-nav-logo" href="/"><img src="/images/maa-emblem.png" alt="" width="77" height="42">Mission Aviation Academy</a>
        <nav class="maa-nav-links" aria-label="Main navigation">${buildDesktopNav()}</nav>
        <a class="maa-nav-cta" href="/saturday#rsvp">Visit Us Saturday</a>
        <button id="maa-hamburger" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div id="maa-mobile-menu" aria-hidden="true">
        ${buildMobileNav()}
        <a class="maa-mobile-cta" href="/saturday#rsvp">Visit Us Saturday</a>
      </div>
    `;

    // Skip link, for people who use a keyboard or a screen reader
    const main = document.querySelector('main');
    if (main) {
      main.id = main.id || 'main';
      main.tabIndex = -1;
      main.style.outline = 'none';
      nav.insertAdjacentHTML('afterbegin', `<a class="maa-skip" href="#${main.id}">Skip to main content</a>`);
    }

    // Wide tables (class maa-stack) become short lists on a phone, each fact with its column name
    document.querySelectorAll('table.maa-stack').forEach((t) => {
      const head = t.rows[0];
      head.classList.add('maa-heads');
      [...t.rows].slice(1).forEach((row) => {
        if (row.cells.length === head.cells.length) [...row.cells].forEach((c, i) => { if (i) c.dataset.l = head.cells[i].textContent.trim(); });
      });
    });

    // Insert at top of body, and give back the space held for it
    document.body.insertBefore(nav, document.body.firstChild);
    if (hold) hold.remove();

    function iframes() { return document.querySelectorAll('iframe'); }

    function closeDropdowns() {
      nav.querySelectorAll('[data-dropdown]').forEach(d => {
        d.classList.remove('open');
        const btn = d.querySelector('button');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      // Restore iframe pointer-events
      iframes().forEach(f => { f.style.pointerEvents = ''; });
    }

    // Dropdown toggle
    nav.querySelectorAll('[data-dropdown]').forEach(item => {
      const btn = item.querySelector('button');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = item.classList.contains('open');
        closeDropdowns();
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          // Disable iframe pointer-events so outside clicks propagate to document
          iframes().forEach(f => { f.style.pointerEvents = 'none'; });
        }
      });
    });

    // Close dropdowns immediately when a dropdown link is clicked (before navigation)
    nav.querySelectorAll('.maa-nav-dropdown').forEach(dd => {
      dd.addEventListener('click', (e) => {
        if (e.target.closest('a')) closeDropdowns();
      });
    });

    // Close dropdowns on outside click (iframes are click-through when dropdown is open)
    document.addEventListener('click', closeDropdowns);

    // Footer year: keep it current without editing every page (Eastern time).
    // Books and games keep 2026, the year they came out.
    const year = new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York', year: 'numeric' });
    document.querySelectorAll('footer p, footer span').forEach((el) => {
      el.childNodes.forEach((n) => {
        if (n.nodeType === 3) n.data = n.data.replace(/© 2026 (?=Infinity Aero Club)/, '© ' + year + ' ');
      });
    });

    // The theme line, at the top of the footer on every page that does not show it already.
    const footers = document.querySelectorAll('footer');
    const foot = footers[footers.length - 1];
    if (foot && !/^\/remember/.test(location.pathname) && !/about the kids/i.test(document.body.textContent)) {
      const line = document.createElement('p');
      line.textContent = 'It\u2019s ALL About the Kids.';
      line.style.cssText = 'margin:0 0 14px;text-align:center;font:italic 700 20px/1.3 Georgia,serif;color:' +
        (/^rgba?\((\d+), (\d+), (\d+)(?!.*, 0\))/.test(getComputedStyle(foot).backgroundColor) && RegExp.$1 * 1 + RegExp.$2 * 1 + RegExp.$3 * 1 < 300 ? '#C9A227' : '#0D2240') + ';grid-column:1/-1;flex-basis:100%';
      foot.prepend(line);
    }

    // Links we share end in ?from=facebook, ?from=eventbrite and so on. Keep that one
    // word until the tab closes, so a sign-up form on a later page can pass it on.
    const from = new URLSearchParams(location.search).get('from');
    try { if (from && /^[a-z-]{2,20}$/.test(from)) sessionStorage.setItem('maa-from', from); window.maaFrom = sessionStorage.getItem('maa-from') || undefined; } catch (e) { /* storage is off */ }

    // Mobile hamburger
    const burger = nav.querySelector('#maa-hamburger');
    const mobileMenu = nav.querySelector('#maa-mobile-menu');
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
    });

    function closeMobileMenu() {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMobileMenu();
    });

    // Close everything on a tap outside the nav, on Escape, and when Back restores the page
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) closeMobileMenu(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeDropdowns(); closeMobileMenu(); }
    });
    window.addEventListener('pageshow', () => { closeDropdowns(); closeMobileMenu(); });
  }

  // Hold the menu's height while the page loads, so nothing jumps when it appears
  let hold = null;
  if (document.readyState === 'loading') {
    hold = document.createElement('style');
    hold.textContent = 'body::before{content:"";display:block;height:67px;background:#0D2240}';
    document.head.appendChild(hold);
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
