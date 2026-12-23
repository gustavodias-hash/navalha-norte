// Navalha Norte: progressive enhancement. The page works without this file.


// Everything this file writes on the page, in the language of the page. The rest of the text is in the HTML.
const hours12 = (min) => `${Math.floor(min / 60) % 12 || 12}${min % 60 ? `:${String(min % 60).padStart(2, '0')}` : ''} ${min < 720 ? 'am' : 'pm'}`;
const hours24 = (min) => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;
// Each language shows the same shop in another city, with its own number, time zone and map.
// The numbers are placeholders on purpose. To change one across its pages: npm run phone -- NUMBER
const TEXTS = {
  'pt-BR': {
    whatsapp: '5500000000000',
    timeZone: 'America/Sao_Paulo',
    mapQuery: 'Centro, Rio Verde - GO',
    message: (service) => `Olá! Vi o site da Navalha Norte e quero agendar${service ? `: ${service}.` : ' um horário.'}`,
    photo: (alt, i, total) => `${alt} (${i} de ${total})`,
    days: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
    today: 'hoje',
    tomorrow: 'amanhã',
    opens: (when, min) => `abre ${when} às ${hours24(min)}`,
    closes: (min) => `fecha às ${hours24(min)}`,
    lastSlot: (min) => `último encaixe às ${hours24(min)}`,
    open: 'Aberto agora',
    closed: 'Fechado agora',
    slotsOver: 'Encaixes encerrados',
    hint: 'Pode mandar mensagem agora: a gente responde assim que abrir.',
    slotsOverHint: 'Encaixes de hoje encerrados. Mande mensagem para marcar o próximo horário.',
    todayTag: 'Hoje',
    map: 'Mapa do Centro de Rio Verde (GO) no Google Maps',
  },
  en: {
    whatsapp: '15125550100',
    timeZone: 'America/Chicago',
    mapQuery: 'Downtown, Austin, TX',
    message: (service) => `Hi! I saw the Navalha Norte website and I'd like to book${service ? `: ${service}.` : ' a time.'}`,
    photo: (alt, i, total) => `${alt} (${i} of ${total})`,
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    today: 'today',
    tomorrow: 'tomorrow',
    opens: (when, min) => `opens ${when} at ${hours12(min)}`,
    closes: (min) => `closes at ${hours12(min)}`,
    lastSlot: (min) => `last booking at ${hours12(min)}`,
    open: 'Open now',
    closed: 'Closed now',
    slotsOver: 'No more bookings today',
    hint: 'You can text us now. We’ll reply as soon as we open.',
    slotsOverHint: 'Today’s bookings are over. Text us to get the next open time.',
    todayTag: 'Today',
    map: 'Map of downtown Austin, Texas, on Google Maps',
  },
};
const lang = document.documentElement.lang;
const text = TEXTS[lang];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- WhatsApp links: all built from the number of the page ---------- */
const waUrl = (service) => `https://wa.me/${text.whatsapp}?text=${encodeURIComponent(text.message(service))}`;

for (const link of $$('[data-wa]')) link.href = waUrl(link.dataset.wa);

/* ---------- Header: turns solid and shrinks on scroll (no scroll listener) ---------- */
const header = $('[data-header]');
const sentinel = document.createElement('div');
sentinel.setAttribute('aria-hidden', 'true');
sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:48px;pointer-events:none';
document.body.prepend(sentinel);
new IntersectionObserver(([entry]) => {
  header.classList.toggle('is-scrolled', !entry.isIntersecting);
}).observe(sentinel);

/* ---------- Compact menu on mobile ---------- */
const toggle = $('[data-menu-toggle]');
const nav = $('[data-nav]');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  nav.toggleAttribute('data-open', open);
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.hasAttribute('data-open')) { setMenu(false); toggle.focus(); }
});
document.addEventListener('click', (e) => {
  if (nav.hasAttribute('data-open') && !e.target.closest('[data-header]')) setMenu(false);
});
matchMedia('(min-width: 60em)').addEventListener('change', () => setMenu(false));

/* ---------- Language switch: a plain link that also keeps the section on screen ---------- */
// Every section carries the id it has in the other language (data-alt-id)
for (const link of $$('[data-lang-link]')) {
  const page = link.getAttribute('href');
  link.addEventListener('click', () => {
    const current = $$('[data-alt-id]').findLast((section) => section.getBoundingClientRect().top <= innerHeight / 2);
    link.href = !current || current.hasAttribute('data-hero') ? page : `${page}#${current.dataset.altId}`;
  });
}

/* ---------- Decorative motion that ends (WCAG 2.2.2) ---------- */
// Hero pole: spins for at most 5 s after load; after that, only while the pointer is over the pole or the photo (CSS)
const pole = $('[data-pole]');
if (pole) {
  pole.classList.add('is-running');
  setTimeout(() => pole.classList.remove('is-running'), Math.max(0, 5000 - performance.now()));
}
// Open-now dot: the 2 pulses only run while the status is on screen
const loopObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) target.classList.toggle('is-running', isIntersecting);
});
for (const el of $$('[data-status]')) loopObserver.observe(el);

/* ---------- Scroll reveal: IntersectionObserver fallback ---------- */
if (!CSS.supports('animation-timeline: view()')) {
  // First call: hides only what is off screen; then reveals it on entry
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) {
        entry.target.classList.add('is-pending');
        continue;
      }
      entry.target.classList.remove('is-pending');
      revealObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of $$('.reveal')) revealObserver.observe(el);
}

/* ---------- Gallery: <dialog> lightbox + View Transitions (progressive enhancement) ---------- */
const dialog = $('[data-lightbox-dialog]');
const lbImg = $('[data-lightbox-img]');
const lbCaption = $('[data-lightbox-caption]');
const lbLinks = $$('[data-lightbox]');
let lbIndex = 0;

// Same format the browser picked for the thumbnail; 800 or 1280 px depending on the screen
const lbSource = (link) => {
  const thumb = $('img', link);
  const match = thumb.currentSrc.match(/\.(avif|webp|jpg)$/);
  const ext = match ? match[1] : 'jpg';
  const width = innerWidth * devicePixelRatio > 900 ? 1280 : 800;
  return { thumb, src: link.getAttribute('href').replace(/-1280\.jpg$/, `-${width}.${ext}`) };
};

const lbFill = async (i) => {
  lbIndex = (i + lbLinks.length) % lbLinks.length;
  const { thumb, src } = lbSource(lbLinks[lbIndex]);
  lbImg.width = Number(thumb.getAttribute('width'));
  lbImg.height = Number(thumb.getAttribute('height'));
  // The caption (figcaption, aria-live) describes the photo and is announced on change; the empty alt avoids reading it twice
  lbCaption.textContent = text.photo(thumb.alt, lbIndex + 1, lbLinks.length);
  lbImg.loading = 'eager'; // a lazy image does not load until its dialog opens once, so decode() would wait for the limit
  lbImg.src = src;
  try {
    await Promise.race([lbImg.decode(), new Promise((resolve) => setTimeout(resolve, 700))]);
  } catch {
    // image still loading: go on without waiting
  }
};

const lbOpen = async (i) => {
  const { thumb } = lbSource(lbLinks[i]);
  if (!document.startViewTransition || reduceMotion.matches) {
    await lbFill(i);
    dialog.showModal();
    return;
  }
  thumb.style.viewTransitionName = 'photo';
  const transition = document.startViewTransition(async () => {
    thumb.style.viewTransitionName = '';
    await lbFill(i);
    lbImg.style.viewTransitionName = 'photo';
    dialog.showModal();
  });
  transition.finished.finally(() => { lbImg.style.viewTransitionName = ''; });
};

for (const [i, link] of lbLinks.entries()) {
  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    lbOpen(i);
  });
}
$('[data-lightbox-close]').addEventListener('click', () => dialog.close());
$('[data-lightbox-prev]').addEventListener('click', () => lbFill(lbIndex - 1));
$('[data-lightbox-next]').addEventListener('click', () => lbFill(lbIndex + 1));
// Touch: swiping sideways changes the photo; swiping down closes it (pinch-zoom is left to the browser)
let touchStart = null;
let swiped = false;
dialog.addEventListener('pointerdown', (e) => {
  swiped = false;
  touchStart = e.pointerType === 'mouse' || e.target.closest('button') ? null : { x: e.clientX, y: e.clientY, id: e.pointerId };
});
dialog.addEventListener('pointerup', (e) => {
  if (!touchStart || e.pointerId !== touchStart.id) return;
  const dx = e.clientX - touchStart.x;
  const dy = e.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    swiped = true;
    lbFill(lbIndex + (dx < 0 ? 1 : -1));
  } else if (dy > 80 && dy > Math.abs(dx) * 1.5) {
    swiped = true;
    dialog.close();
  }
});
dialog.addEventListener('pointercancel', () => { touchStart = null; });
dialog.addEventListener('click', (e) => {
  if (swiped) { swiped = false; return; }
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') lbFill(lbIndex - 1);
  if (e.key === 'ArrowRight') lbFill(lbIndex + 1);
});
dialog.addEventListener('close', () => lbLinks[lbIndex].focus({ preventScroll: true }));

/* ---------- Testimonials: previous/next buttons and arrow keys (no autoplay) ---------- */
const carousel = $('[data-carousel]');
const track = $('[data-carousel-track]');
const prevBtn = $('[data-carousel-prev]');
const nextBtn = $('[data-carousel-next]');
const slides = [...track.children];

// Smooth scrolling comes from CSS (scroll-behavior) and respects reduced motion
const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
const go = (dir) => carousel.scrollBy({ left: dir * step() });
const updateButtons = () => {
  const max = carousel.scrollWidth - carousel.clientWidth - 2;
  prevBtn.disabled = carousel.scrollLeft <= 2;
  nextBtn.disabled = carousel.scrollLeft >= max;
};
let ticking = false;
carousel.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateButtons(); ticking = false; });
}, { passive: true });
prevBtn.addEventListener('click', () => go(-1));
nextBtn.addEventListener('click', () => go(1));
carousel.addEventListener('keydown', (e) => {
  if (e.target !== carousel) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
});
$('[data-carousel-controls]').hidden = false;
// Runs right after layout, on load and on resize, so reading the sizes does not force a reflow
new ResizeObserver(updateButtons).observe(carousel);

/* ---------- Opening hours: open or closed now, in the time zone of the shop ---------- */
// day of the week (0 = Sunday) -> [opens, closes] in hours; null = closed
const HOURS = { 0: null, 1: null, 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [8, 18] };
const WEEKDAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const shopClock = new Intl.DateTimeFormat('en-US', {
  timeZone: text.timeZone, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
});

const nowAtTheShop = () => {
  const p = Object.fromEntries(shopClock.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return { day: WEEKDAY[p.weekday], minutes: Number(p.hour) * 60 + Number(p.minute) };
};

const nextOpening = (day, minutes) => {
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = HOURS[d];
    if (!h || (i === 0 && minutes >= h[0] * 60)) continue;
    return text.opens(i === 0 ? text.today : i === 1 ? text.tomorrow : text.days[d], h[0] * 60);
  }
  return '';
};

// Last booking slot 40 minutes before closing (same as the note in the hours section)
const LAST_SLOT_MIN = 40;

const updateStatus = () => {
  const { day, minutes } = nowAtTheShop();
  const h = HOURS[day];
  const lastSlot = h ? h[1] * 60 - LAST_SLOT_MIN : 0;
  const withinHours = Boolean(h) && minutes >= h[0] * 60 && minutes < h[1] * 60;
  const isOpen = withinHours && minutes < lastSlot;
  const slotsOver = withinHours && !isOpen;
  const labelText = isOpen ? text.open : slotsOver ? text.slotsOver : text.closed;
  const detailText = isOpen
    ? (lastSlot - minutes <= 60 ? text.lastSlot(lastSlot) : text.closes(h[1] * 60))
    : nextOpening(day, minutes);

  for (const el of $$('[data-status]')) {
    // Built once, then only the text changes: recreating the dot would restart the pulse every minute
    if (!el.classList.contains('is-ready')) {
      const dot = document.createElement('span');
      dot.className = 'status__dot';
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.className = 'status__label';
      const detail = document.createElement('span');
      detail.className = 'status__detail';
      el.append(dot, label, detail);
      if (el.hasAttribute('data-status-hint')) {
        const hint = document.createElement('span');
        hint.className = 'status__hint';
        el.append(hint);
      }
      el.classList.add('is-ready');
    }
    $('.status__label', el).textContent = labelText;
    $('.status__detail', el).textContent = `· ${detailText}`;
    const hint = $('.status__hint', el);
    if (hint) {
      hint.textContent = slotsOver ? text.slotsOverHint : text.hint;
    }
    el.classList.toggle('is-open', isOpen);
  }

  for (const row of $$('[data-hours] tr[data-day]')) {
    const isToday = Number(row.dataset.day) === day;
    row.classList.toggle('is-today', isToday);
    const th = $('th', row);
    let tag = $('.today-tag', th);
    if (isToday && !tag) {
      tag = document.createElement('span');
      tag.className = 'today-tag';
      tag.textContent = text.todayTag;
      th.append(' ', tag);
    } else if (!isToday && tag) {
      tag.remove();
    }
  }
};

updateStatus();
setInterval(updateStatus, 60_000);

/* ---------- Map facade: the Google iframe is only added after the click ---------- */
const map = $('[data-map]');
const mapBtn = $('[data-map-open]');
mapBtn.hidden = false;
$('[data-map-hint]').hidden = false;
mapBtn.addEventListener('click', () => {
  map.classList.add('is-loading');
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.google.com/maps?q=${encodeURIComponent(text.mapQuery)}&hl=${lang}&output=embed`;
  iframe.title = text.map;
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  iframe.allowFullscreen = true;
  iframe.addEventListener('load', () => {
    map.classList.replace('is-loading', 'is-loaded');
  }, { once: true });
  map.append(iframe);
  iframe.focus();
}, { once: true });

/* ---------- Floating WhatsApp button: appears when the hero leaves the viewport and pulses twice, only once ---------- */
// It steps aside while the bottom band of the screen shows right-aligned content or another booking button
// ([data-fab-avoid]: price list rows, opening hours, closing call), so it never covers anything.
const waFloat = $('[data-wa-float]');
let hasPulsed = false;
let heroInView = true;
const covering = new Set();
const updateFloat = () => {
  const show = !heroInView && covering.size === 0;
  waFloat.classList.toggle('is-visible', show);
  if (show && !hasPulsed) {
    hasPulsed = true;
    waFloat.classList.add('is-pulsing');
    waFloat.addEventListener('animationend', () => waFloat.classList.remove('is-pulsing'), { once: true });
  }
};
new IntersectionObserver(([entry]) => {
  heroInView = entry.isIntersecting;
  updateFloat();
}).observe($('[data-hero]'));
const bottomBandObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) covering[isIntersecting ? 'add' : 'delete'](target);
  updateFloat();
}, { rootMargin: '-82% 0px 0px 0px' });
for (const el of $$('[data-fab-avoid]')) bottomBandObserver.observe(el);
