// Navalha Norte: melhorias progressivas. A página funciona sem este arquivo.

// Número do WhatsApp (placeholder inválido de propósito). Troque aqui e no JSON-LD do index.html.
const WHATSAPP = '5500000000000';
const MENSAGEM = 'Olá! Vi o site da Navalha Norte e quero agendar';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

document.documentElement.classList.add('js');

/* ---------- Links de WhatsApp: todos montados a partir da constante ---------- */
const waUrl = (servico) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(servico ? `${MENSAGEM}: ${servico}.` : `${MENSAGEM} um horário.`)}`;

for (const link of $$('[data-wa]')) link.href = waUrl(link.dataset.wa);

/* ---------- Cabeçalho: fundo sólido e encolhe ao rolar (sem listener de scroll) ---------- */
const header = $('[data-header]');
const sentinel = document.createElement('div');
sentinel.setAttribute('aria-hidden', 'true');
sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:48px;pointer-events:none';
document.body.prepend(sentinel);
new IntersectionObserver(([entry]) => {
  header.classList.toggle('is-scrolled', !entry.isIntersecting);
}).observe(sentinel);

/* ---------- Menu compacto no celular ---------- */
const toggle = $('[data-menu-toggle]');
const nav = $('#menu-principal');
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

/* ---------- Listras do poste: só giram quando visíveis ---------- */
const poleObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) target.classList.toggle('is-running', isIntersecting);
});
for (const pole of $$('[data-pole]')) poleObserver.observe(pole);

/* ---------- Galeria: lightbox com <dialog> + View Transitions (melhoria progressiva) ---------- */
const dialog = $('[data-lightbox-dialog]');
const lbImg = $('[data-lightbox-img]');
const lbCaption = $('[data-lightbox-caption]');
const lbLinks = $$('[data-lightbox]');
let lbIndex = 0;

// Mesmo formato que o navegador escolheu na miniatura; 800 ou 1280 px conforme a tela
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
  lbImg.alt = thumb.alt;
  lbCaption.textContent = `${thumb.alt} (${lbIndex + 1} de ${lbLinks.length})`;
  lbImg.src = src;
  try {
    await Promise.race([lbImg.decode(), new Promise((resolve) => setTimeout(resolve, 700))]);
  } catch {
    // imagem ainda carregando: segue sem esperar
  }
};

const lbOpen = async (i) => {
  const { thumb } = lbSource(lbLinks[i]);
  if (!document.startViewTransition || reduceMotion.matches) {
    await lbFill(i);
    dialog.showModal();
    return;
  }
  thumb.style.viewTransitionName = 'foto';
  const transition = document.startViewTransition(async () => {
    thumb.style.viewTransitionName = '';
    await lbFill(i);
    lbImg.style.viewTransitionName = 'foto';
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
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') lbFill(lbIndex - 1);
  if (e.key === 'ArrowRight') lbFill(lbIndex + 1);
});
dialog.addEventListener('close', () => lbLinks[lbIndex].focus({ preventScroll: true }));

/* ---------- Depoimentos: anterior/próximo e setas do teclado (sem autoplay) ---------- */
const carousel = $('[data-carousel]');
const track = $('[data-carousel-track]');
const prevBtn = $('[data-carousel-prev]');
const nextBtn = $('[data-carousel-next]');
const slides = [...track.children];

// A rolagem suave vem do CSS (scroll-behavior), respeitando reduced motion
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
updateButtons();
