// Navalha Norte: melhorias progressivas. A página funciona sem este arquivo.

// Número do WhatsApp (placeholder inválido de propósito). Para trocar em todo o site: npm run phone -- 55DDNUMERO
const WHATSAPP = '5500000000000';
const MENSAGEM = 'Olá! Vi o site da Navalha Norte e quero agendar';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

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

/* ---------- Movimento decorativo com fim (WCAG 2.2.2) ---------- */
// Poste do hero: gira no máximo 5 s depois do carregamento; depois, só com o mouse sobre o poste ou a foto (CSS)
const pole = $('[data-pole]');
if (pole) {
  pole.classList.add('is-running');
  setTimeout(() => pole.classList.remove('is-running'), Math.max(0, 5000 - performance.now()));
}
// Ponto de "Aberto agora": os 2 pulsos só correm enquanto o status está na tela
const loopObserver = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) target.classList.toggle('is-running', isIntersecting);
});
for (const el of $$('[data-status]')) loopObserver.observe(el);

/* ---------- Revelação ao rolar: alternativa via IntersectionObserver ---------- */
if (!CSS.supports('animation-timeline: view()')) {
  // 1ª chamada: esconde só o que está fora da tela; depois revela ao entrar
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
  // A legenda (figcaption, aria-live) descreve a foto e é anunciada ao trocar; o alt vazio evita ler duas vezes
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
// Toque: deslizar para o lado troca a foto; deslizar para baixo fecha (o pinch-zoom continua com o navegador)
let toque = null;
let deslizou = false;
dialog.addEventListener('pointerdown', (e) => {
  deslizou = false;
  toque = e.pointerType === 'mouse' || e.target.closest('button') ? null : { x: e.clientX, y: e.clientY, id: e.pointerId };
});
dialog.addEventListener('pointerup', (e) => {
  if (!toque || e.pointerId !== toque.id) return;
  const dx = e.clientX - toque.x;
  const dy = e.clientY - toque.y;
  toque = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    deslizou = true;
    lbFill(lbIndex + (dx < 0 ? 1 : -1));
  } else if (dy > 80 && dy > Math.abs(dx) * 1.5) {
    deslizou = true;
    dialog.close();
  }
});
dialog.addEventListener('pointercancel', () => { toque = null; });
dialog.addEventListener('click', (e) => {
  if (deslizou) { deslizou = false; return; }
  if (e.target === dialog) dialog.close();
});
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
requestAnimationFrame(updateButtons);

/* ---------- Horário: "Aberto agora / Fechado agora" no fuso America/Sao_Paulo ---------- */
// dia da semana (0 = domingo) -> [abre, fecha] em horas; null = fechado
const HORARIO = { 0: null, 1: null, 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [8, 18] };
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const WEEKDAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const relogioSP = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
});

const agoraSP = () => {
  const p = Object.fromEntries(relogioSP.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return { dia: WEEKDAY[p.weekday], minutos: Number(p.hour) * 60 + Number(p.minute) };
};

const proximaAbertura = (dia, minutos) => {
  for (let i = 0; i < 7; i++) {
    const d = (dia + i) % 7;
    const h = HORARIO[d];
    if (!h || (i === 0 && minutos >= h[0] * 60)) continue;
    const quando = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : DIAS[d];
    return `abre ${quando} às ${h[0]}h`;
  }
  return '';
};

// Último encaixe 40 minutos antes de fechar (o mesmo que a nota da seção de horário diz)
const ENCAIXE_MIN = 40;
const hora = (min) => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;

const atualizarStatus = () => {
  const { dia, minutos } = agoraSP();
  const h = HORARIO[dia];
  const ultimo = h ? h[1] * 60 - ENCAIXE_MIN : 0;
  const dentro = Boolean(h) && minutos >= h[0] * 60 && minutos < h[1] * 60;
  const aberto = dentro && minutos < ultimo;
  const encerrado = dentro && !aberto;
  const rotulo = aberto ? 'Aberto agora' : encerrado ? 'Encaixes encerrados' : 'Fechado agora';
  const detalhe = aberto
    ? (ultimo - minutos <= 60 ? `último encaixe às ${hora(ultimo)}` : `fecha às ${h[1]}h`)
    : proximaAbertura(dia, minutos);

  for (const el of $$('[data-status]')) {
    // Monta uma vez e depois só atualiza o texto: recriar o ponto reiniciaria o pulso a cada minuto
    if (!el.classList.contains('is-ready')) {
      const dot = document.createElement('span');
      dot.className = 'status__dot';
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.className = 'status__label';
      const extra = document.createElement('span');
      extra.className = 'status__detail';
      el.append(dot, label, extra);
      if (el.hasAttribute('data-status-hint')) {
        const hint = document.createElement('span');
        hint.className = 'status__hint';
        el.append(hint);
      }
      el.classList.add('is-ready');
    }
    $('.status__label', el).textContent = rotulo;
    $('.status__detail', el).textContent = `· ${detalhe}`;
    const hint = $('.status__hint', el);
    if (hint) {
      hint.textContent = encerrado
        ? 'Encaixes de hoje encerrados. Mande mensagem para marcar o próximo horário.'
        : 'Pode mandar mensagem agora: a gente responde assim que abrir.';
    }
    el.classList.toggle('is-open', aberto);
  }

  for (const row of $$('[data-hours] tr[data-day]')) {
    const hoje = Number(row.dataset.day) === dia;
    row.classList.toggle('is-today', hoje);
    const th = $('th', row);
    let tag = $('.today-tag', th);
    if (hoje && !tag) {
      tag = document.createElement('span');
      tag.className = 'today-tag';
      tag.textContent = 'Hoje';
      th.append(' ', tag);
    } else if (!hoje && tag) {
      tag.remove();
    }
  }
};

atualizarStatus();
setInterval(atualizarStatus, 60_000);

/* ---------- Mapa com fachada: o iframe do Google só entra depois do clique ---------- */
const map = $('[data-map]');
const mapBtn = $('[data-map-open]');
mapBtn.hidden = false;
$('[data-map-hint]').hidden = false;
mapBtn.addEventListener('click', () => {
  map.classList.add('is-loading');
  const iframe = document.createElement('iframe');
  iframe.src = 'https://www.google.com/maps?q=Centro,+Rio+Verde+-+GO&output=embed';
  iframe.title = 'Mapa do Centro de Rio Verde (GO) no Google Maps';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  iframe.allowFullscreen = true;
  iframe.addEventListener('load', () => {
    map.classList.replace('is-loading', 'is-loaded');
  }, { once: true });
  map.append(iframe);
  iframe.focus();
}, { once: true });

/* ---------- WhatsApp flutuante: entra quando o hero sai da tela e pulsa 2 vezes, uma vez só ---------- */
// Sai de cena enquanto a faixa de baixo da tela mostra conteúdo alinhado à direita ou outro botão de agendar
// ([data-fab-avoid]: linhas da tabela de preços, horários, chamada final), para não cobrir nada.
const waFloat = $('[data-wa-float]');
let pulsou = false;
let heroNaTela = true;
const cobrindo = new Set();
const atualizarFlutuante = () => {
  const mostrar = !heroNaTela && cobrindo.size === 0;
  waFloat.classList.toggle('is-visible', mostrar);
  if (mostrar && !pulsou) {
    pulsou = true;
    waFloat.classList.add('is-pulsing');
    waFloat.addEventListener('animationend', () => waFloat.classList.remove('is-pulsing'), { once: true });
  }
};
new IntersectionObserver(([entry]) => {
  heroNaTela = entry.isIntersecting;
  atualizarFlutuante();
}).observe($('[data-hero]'));
const faixaDoBotao = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) cobrindo[isIntersecting ? 'add' : 'delete'](target);
  atualizarFlutuante();
}, { rootMargin: '-82% 0px 0px 0px' });
for (const el of $$('[data-fab-avoid]')) faixaDoBotao.observe(el);
