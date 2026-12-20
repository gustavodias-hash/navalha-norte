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
