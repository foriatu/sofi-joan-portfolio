/* =========================================================
   SOFI & JOAN — interactions
   ========================================================= */
(() => {
'use strict';

const IMG = 'assets/img/';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------- content (from the S&J PRT 2026 deck) ---------- */
const DUO = ['av-sofi.jpg', 'av-joan.jpg'];
const P = [
  {
    id: 'donettes', group: 'agency', tab: 'DO', title: 'Donettes', campaign: '“Son mis reales”',
    line3: 'w/ Bella Kanela', line4: 'Ogilvy Spain — 2026', chip: 'Música · Social · OOH', color: '#7a5a00',
    ratios: [1.13, 1.78, 1.78, 1.78], card: 1, av: DUO,
    desc: 'La cara B de la amistad. La real, con B de Bella Kanela.',
    lede: 'Bella Kanela responde a Teo Lucadamo y su canción <i>Son mis amigos</i> con una <i>tiradera</i>.',
    info: [
      'Para su campaña anual, Donettes quería seguir construyendo sobre el territorio <b>“Son mis amigos”</b>. Un concepto que la marca inauguró el año pasado junto a <b>Teo Lucadamo</b> con una canción sobre la amistad y el buen rollo.',
      'Esta vez, quisimos <b>explorar la cara B de la amistad</b>. La real, con B de <b>Bella Kanela</b>. Una artista emergente de la escena urbana y colaboradora habitual del universo musical de Teo Lucadamo.',
      '<b>“Son mis reales, son mis amigos”</b>, un retrato y celebración de la amistad verdadera. Porque la confianza real es esa que te permite picarte con tus colegas, sabiendo que mañana os vais a volver a sentar juntos a compartir un paquete de Donettes.'
    ],
    sheet: [['Cliente', 'Donettes'], ['Agencia', 'Ogilvy Spain'], ['Dirección de Arte', 'Joan Pintos'], ['Copy', 'Sofia Escardíbul'], ['Año', '2026']],
    quotes: [
      ['Yo soy Bella, Bella Kanela y si abro unos Donettes me los roban los colegas', 'Son mis reales — Spotify'],
      ['Mucho compartir, pero el último pa’ mí', 'Son mis reales — Spotify'],
      ['Dices que es el último y llevas tres', 'Son mis reales — Spotify']
    ],
    extra: { h: 'Un tema de <i>respuesta</i>', p: ['Bella le contesta a Teo que los verdaderos amigos no son los que siempre te dan la razón, sino los que también te vacilan y te la lían.', 'Creamos un tema de respuesta con barras cargadas de pullitas simpáticas entre ambos. Y lo bajamos a la calle: “Abro unos Donettes y me los roban mis colegas”, “El de zebra pa’ mí, me combina con el fit”, “Decías que no querías y ya vas por el cuarto”.'] }
  },
  {
    id: 'lidl', group: 'agency', tab: 'LI', title: 'Lidl', campaign: 'Cuenta nacional',
    line3: 'w/ Arguiñano (mucho)', line4: 'Ogilvy Barcelona — 2024–26', chip: 'TV · OOH · Activación', color: '#0d2f6e',
    ratios: [1.79, 1.78, 1.78], card: 1, av: DUO,
    desc: 'Dos años de rodajes, storyboards, timings cuestionables y Arguiñano. Mucho Arguiñano.',
    lede: 'Que hemos tocado <i>todos los palos</i>, vaya.',
    info: [
      'Durante dos años hemos llevado la cuenta nacional de <b>Lidl</b>, desarrollando sus <b>campañas de televisión</b>. Lo que se traduce en muchos rodajes, gestión con cliente, con productoras, con cliente otra vez, timings cuestionables y Arguiñano. Mucho Arguiñano.',
      'Y aunque la tele se ha llevado buena parte del protagonismo, también hemos hecho nuestras cosas en <b>OOH, activaciones y punto de venta</b>. Que hemos tocado todos los palos, vaya.',
      'Como no podemos enseñarlo todo, hemos seleccionado algunos de nuestros últimos trabajos.'
    ],
    sheet: [['Cliente', 'Lidl'], ['Agencia', 'Ogilvy Barcelona'], ['Dirección creativa', 'Beatriz Salmerón'], ['Dirección de Arte', 'Joan Pintos'], ['Copy', 'Sofia Escardíbul'], ['Año', '2024 – 2026']]
  },
  {
    id: 'sephora', group: 'agency', tab: 'SE', title: 'Sephora', campaign: '“Unwrap your playful side”',
    line3: 'Navidad · Europa', line4: 'Ogilvy Paris × Spain — 2025', chip: 'OOH · Social · YouTube', color: '#7d0f45',
    ratios: [1.78, 0.75, 1.78, 1.78, 0.71, 1.78, 0.75, 0.75, 0.83, 1.79, 1.75], card: 1, av: DUO,
    desc: 'Plantarle cara a la clean girl y volver a 2016: la época dorada del maquillaje.',
    lede: '<i>Dear Santa,</i> bring cut crease back again.',
    info: [
      'Para la <b>campaña de Navidad de Sephora</b>, Ogilvy Paris nos planteó un <b>reto</b> claro: <b>plantarle cara a la estética <i>clean girl</i></b> y <b>recuperar el maquillaje lleno de color</b>, atrevido y, sobre todo, divertido. Ese de probar looks con tus amigas y pasar horas en Sephora.',
      'Para encontrar ese espíritu, <b>volvimos a 2016</b>: <b>la época dorada del maquillaje</b> y de la beauty community, con iconos como James Charles y NikkieTutorials. Aprovechando que empezaban a aparecer indicios de que 2026 podía ser el nuevo 2016, vimos la oportunidad perfecta.',
      '<b>“Unwrap your playful side”</b> es una invitación a volver a jugar con el maquillaje: a todo color, expresivo, sin reglas y por diversión.'
    ],
    sheet: [['Cliente', 'Sephora Europe'], ['Agencia', 'Ogilvy Paris × Ogilvy Spain'], ['Supervisión creativa', 'Nerina Sapino'], ['Dirección de Arte', 'Joan Pintos'], ['Copy', 'Sofia Escardíbul'], ['Año', '2025']],
    quotes: [
      ['The movie I want this season is a 2016 NikkieTutorials video', 'OOH — Paris'],
      ['The only thing I’m baking this winter is my concealer', 'Escaparate'],
      ['Hi sisters, happy 2016', 'Social — @sephorauk']
    ],
    extra: { h: 'Sephora hijacks YouTube’s <i>golden era</i>', p: ['To help people unwrap their playful side, we didn’t just talk about 2016, we time-traveled there.', 'We hijacked YouTube’s iconic beauty culture, <b>turning the most famous 2016 makeup tutorials into invitations</b> to a special event, alongside exclusive gifts.'] }
  },
  {
    id: 'dove', group: 'agency', tab: 'DV', title: 'Dove', campaign: '“Beauty Legacy”',
    line3: 'Born Beautiful', line4: 'Ogilvy — 2025', chip: 'Internacional · OOH', color: '#6b4220',
    ratios: [1.57, 1.78, 1.78, 2.04, 1.5, 1.76, 1.78, 1.78], card: 3, av: DUO,
    desc: 'La belleza que heredamos de nuestras familias. Porque nuestros rasgos cuentan historias.',
    lede: 'When you look in the mirror, you see yourself, and <i>all those who came before you.</i>',
    info: [
      'Ante el <b>auge de las cirugías estéticas y la “Instagram face”</b>, Dove quiso reivindicar una forma distinta de entender la belleza: una que no exige transformarnos, sino que nos <b>invita a celebrar quiénes somos</b>.',
      'Bajo su territorio <b>Born Beautiful</b>, desarrollamos <b>Beauty Legacy</b>, una campaña que pone el foco en la belleza que heredamos de nuestras familias. Porque nuestros rasgos cuentan historias, guardan recuerdos y nos conectan con quienes vinieron antes.',
      'Una forma de <b>reivindicar todo aquello que recibimos al nacer</b> y recordar que nuestra belleza no necesita ser transformada para mostrar todo su potencial.'
    ],
    sheet: [['Cliente', 'Dove'], ['Agencia', 'Ogilvy'], ['Dirección creativa', 'Beatriz Salmerón'], ['Dirección de Arte', 'Joan Pintos'], ['Copy', 'Sofia Escardíbul'], ['Año', '2025']],
    quotes: [
      ['The Wangs’ smile celebrates their beauty legacy', 'OOH'],
      ['The Osorios’ cheeks celebrate their beauty legacy', 'OOH'],
      ['The Sharmas’ nose celebrates their beauty legacy', 'Metro'],
    ],
    funfact: 'Fun fact not so fun: cliente internacional, la señora Dove, llegó a comprar la campaña, pero por ahora la pelota sigue en su tejado. Quién sabe, quizá algún día la veamos en Times Square. Si pasa, esperamos que al menos nos inviten.'
  },
  {
    id: 'parkguell', group: 'agency', tab: 'PG', title: 'Park Güell', campaign: '“Viure per creure”',
    line3: '100 años', line4: 'Ogilvy Barcelona — 2025', chip: 'OOH · Activación · Sant Jordi', color: '#1d3c86',
    ratios: [1.78, 1.78, 1.78, 0.71, 1.78, 0.71, 1.5, 1.78, 1.78, 0.71, 1.78, 3.01, 3.01, 3.01], card: 1, av: DUO,
    desc: 'No solo un monumento de Gaudí, sino un lugar vivo.',
    lede: 'Fem 100 anys i seguim sent <i>els més moderns.</i>',
    info: [
      'Para el concurso del <b>100º aniversario del Park Güell</b>, no queríamos limitarnos a hacer un homenaje histórico. Queríamos recordar a la gente que este no es solo un monumento de Gaudí, sino un lugar vivo.',
      'De ahí nació <b>“Viure per creure”</b>, con la idea de mostrar cómo cualquier <b>acción cotidiana</b> se convierte en una <b>experiencia fantástica</b> cuando ocurre dentro del Park.'
    ],
    sheet: [['Cliente', 'BSM / Ajuntament de Barcelona'], ['Agencia', 'Ogilvy Barcelona'], ['Dirección creativa', 'Enrique Almodóvar'], ['Dirección de Arte', 'Joan Pintos'], ['Copy', 'Sofia Escardíbul'], ['Año', '2025']],
    quotes: [
      ['Llegir un llibre dins d’una obra d’art', 'Metro'],
      ['Córrer dins de formes impossibles', 'OOH veïns i turistes'],
      ['Who thought you could meet a dragon', 'Aeroport'],
    ],
    extra: { h: 'Si el Park Güell parece sacado de un cuento, ¿qué mejor que <i>Sant Jordi?</i>', p: ['Para llevar su fantasía a las calles de Barcelona, nos infiltramos en las novelas más fantásticas de la ciudad con <b>puntos de libro</b> que esconden una entrada doble para disfrutar el Park Güell en una visita guiada.', '“Aquí la fantasia també agafa alçada.” “Això no és un regne, però te molta fantasia.” “Si busques dracs, aquí es deixen veure.”'] }
  },
  {
    id: 'balco', group: 'agency', tab: 'BG', title: 'Balcó Gastronòmic', campaign: '“Amb molt de gust”',
    line3: 'Port Olímpic', line4: 'Ogilvy Barcelona — 2026', chip: 'Film · OOH · Prensa', color: '#8a3a17',
    ratios: [1.78, 1.78, 1.78, 1.78, 1.78, 1.78, 1.78, 1.78, 0.67, 0.68, 1.78, 0.67, 0.67, 1.33, 0.67], card: 1, av: DUO,
    desc: 'Con mucho gusto de recibirte, por la cocina y por los detalles.',
    lede: 'Hi ha dinars que demanen <i>vistes al mar.</i>',
    info: [
      'El <b>Balcó es un nuevo espacio gastronómico en el Port Olímpic</b> de Barcelona. Una zona que durante años muchos barceloneses asociaron con el ambiente nocturno, pero que hoy reúne <b>diez propuestas gastronómicas</b> de calidad en un entorno bonito, cuidado y pensado para disfrutar.',
      'Para presentarlo a la ciudad, creamos <b>“Con mucho gusto”</b>. Con mucho gusto de recibirte, con mucho gusto por la cocina y con aún más gusto por los detalles.'
    ],
    sheet: [['Cliente', 'BSM / Ajuntament de Barcelona'], ['Agencia', 'Ogilvy Barcelona'], ['Dirección creativa', 'Beatriz Salmerón'], ['Dirección de Arte', 'Joan Pintos'], ['Copy', 'Sofia Escardíbul'], ['Productora', 'White Horse'], ['Realizador', 'Bernat Lliteras'], ['Año', '2026']],
    quotes: [
      ['Tastar el nou Balcó del Port Olímpic? Amb molt de gust', 'OOH'],
      ['Tapas to share, views to stay for. With such a pleasure', 'OOH'],
      ['Un día cualquiera que se convierte en especial', 'Prensa'],
    ]
  },
  {
    id: 'desfirmaos', group: 'music', tab: 'DF', title: '@desfirmaos', campaign: 'Music curation',
    line3: 'w/ Sofi', line4: 'Marca propia — desde 2023', chip: 'Pódcast · Curation · Promo', color: '#4a1c8c',
    ratios: [1.33, 1.36, 1.27, 0.56, 1.51, 1.33], card: 1, av: ['av-sofi-dj.jpg'],
    desc: 'Los que aún están por firmar. Los desfirmaos.',
    lede: 'Promocionamos artistas <i>desconocidos y emergentes</i> del género urbano.',
    info: [
      'Promocionamos artistas desconocidos y emergentes del género urbano. Los que aún están por firmar. Los <b>desfirmaos</b>.',
      'Una marca nacida para dar voz a la escena: entrevistas, sesiones, curaduría y mucho directo. Y, de paso, Sofi como <b>music curator en Groover</b>.'
    ],
    sheet: [['Proyecto', '@desfirmaos'], ['Fundadora', 'Sofia Escardíbul'], ['Rol', 'Music Curation & Promotion'], ['Formato', 'Pódcast, sesiones, social']],
    stats: [['+100', 'artistas descubiertos'], ['+350', 'canciones promocionadas'], ['+120', 'music curations en Groover'], ['10', 'entrevistas en nuestro pódcast']]
  },
  {
    id: 'poramor', group: 'music', tab: 'PA', title: '@por_amor.jpg', campaign: 'Music branding',
    line3: 'w/ Joan', line4: 'Estudio propio — 2026', chip: 'Pósters · Portadas · Merch', color: '#7a0d1c',
    ratios: [0.8, 1.0, 1.0, 0.8, 0.56], card: 2, av: ['av-joan.jpg'],
    desc: 'Todo hecho por amor al arte.',
    lede: 'Todo hecho <i>por amor al arte.</i>',
    info: [
      'Pósters, portadas, visuales y universos visuales para artistas. Y todo lo que me inspire lo suficiente como para convertirlo en diseño.',
      'Desde <i>El Verbo Ser a mi manera</i> hasta una camiseta para un concierto en Roma: tipografía, ilustración y mucha obsesión por el detalle.'
    ],
    sheet: [['Proyecto', '@por_amor.jpg'], ['Diseñador', 'Joan Pintos'], ['Rol', 'Music Branding & Visuals'], ['Formato', 'Pósters, portadas, merch']]
  },
  {
    id: 'fstvl', group: 'music', tab: 'FB', title: 'FSTVL B', campaign: '¿Qué pasa cuando nos juntamos?',
    line3: 'w/ Sofi & Joan', line4: 'Collab extraoficial — 2026', chip: 'Collab · Pegatinas', color: '#8c1457',
    ratios: [0.79, 1.78, 0.56], card: 1, av: DUO,
    desc: 'La collab oficial de @desfirmaos × @por_amor.jpg.',
    lede: '¿Qué pasa cuando <i>nos juntamos?</i>',
    info: [
      'Collab oficial de <b>@desfirmaos</b> con <b>@por_amor.jpg</b> por el diseño de las pegatinas.',
      'Collab extraoficial con <b>FSTVL B</b> porque no tenían ni idea de todo esto. Un besito para Desfirmaos.'
    ],
    sheet: [['Proyecto', 'Pegatinas FSTVL B'], ['Copy & curation', 'Sofia Escardíbul'], ['Diseño', 'Joan Pintos'], ['Estado', 'Extraoficial (shhh)']]
  }
];
/* videos from the deck (assets/video) — v: [file, ratio, label] */
const VID = 'assets/video/';
const VIDEOS = {
  lidl: [['lidl-spot-1', 16 / 9, 'Spot TV'], ['lidl-spot-2', 16 / 9, 'Spot TV — Lidl Plus']],
  balco: [['balco-film', 16 / 9, 'Film — Amb molt de gust']],
  desfirmaos: [['desfirmaos-calle', 9 / 16, 'Reel'], ['desfirmaos-klub', 9 / 16, 'Desfirmaos Klub'], ['desfirmaos-tiktok', 9 / 16, 'TikTok']]
};
P.forEach((p, i) => {
  p.n = i + 1;
  p.imgs = p.ratios.map((r, k) => ({ src: `${IMG}${p.id}-${String(k + 1).padStart(2, '0')}.jpg`, r }));
  p.videos = (VIDEOS[p.id] || []).map(([f, r, label]) => ({ src: `${VID}${f}.mp4`, poster: `${VID}${f}.jpg`, r, label }));
});
const img = (p) => p.imgs[p.card - 1].src;
const loopVid = (v, cls = '', poster) => `<video class="${cls}" src="${v.src}" poster="${poster || v.poster}" muted loop playsinline preload="none" data-autoplay></video>`;

/* autoplay videos only while visible */
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
  else v.pause();
}), { threshold: .15 });
const watchVideos = root => root.querySelectorAll('video[data-autoplay]').forEach(v => vio.observe(v));
const pad = (n) => String(n).padStart(2, '0');

/* ---------- build cards + tabs ---------- */
const cardsEl = document.querySelector('.cards');
const track = document.querySelector('.tabs__track');
let filter = 'agency';

function cardHTML(p) {
  const av = p.av.map(a => `<img src="${IMG}${a}" alt="" loading="lazy">`).join('');
  const src = img(p);
  return `
  <article class="card" id="p-${p.id}" data-id="${p.id}" data-cursor="Ver" tabindex="0" role="button" aria-label="Ver proyecto ${p.title}">
    <div class="card__media"><img src="${src}" alt="${p.title} — ${p.campaign.replace(/[“”"]/g,'')}">${p.videos.length ? loopVid(p.videos[0], 'card__video', src) + '<span class="card__play mono">▶ Vídeo</span>' : ''}<span class="chip">${p.chip}</span></div>
    <div class="card__panel">
      <img class="card__blur" src="${src}" alt="" aria-hidden="true">
      <div class="card__top">
        <div>
          <h3 class="card__title"><span class="t"><span>${p.title}</span></span><span class="t"><span>${p.campaign}</span></span><span class="t"><span>${p.line3}</span></span><span class="t"><span>${p.line4}</span></span></h3>
          <div class="card__icons" aria-hidden="true"><span>↗</span><span>${p.imgs.length}</span></div>
        </div>
        <div class="card__av">${av}</div>
      </div>
      <div class="card__bottom"><span class="pill">Ver proyecto <span>→</span></span></div>
    </div>
  </article>`;
}

/* ---------- split words helper ---------- */
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'word';
          const s = document.createElement('span'); s.textContent = t; w.appendChild(s); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('word')) walk(n);
    });
  };
  walk(el);
  return el.querySelectorAll('.word > span');
}

/* ---------- smooth scroll ---------- */
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (!REDUCED && window.Lenis) {
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const hdrH = () => document.querySelector('.hdr').offsetHeight;
const scrollTo = (el, immediate) => {
  if (typeof el === 'string') el = document.querySelector(el);
  const off = el ? -(hdrH() + 8) : 0;
  if (lenis) lenis.scrollTo(el || 0, { offset: off, duration: 1.4, immediate: !!immediate, force: true });
  else window.scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY + off : 0, behavior: immediate || REDUCED ? 'auto' : 'smooth' });
};

/* ---------- cursor ---------- */
const cursor = document.querySelector('.cursor');
const cLabel = cursor.querySelector('.cursor__label');
if (FINE) {
  const pos = { x: innerWidth / 2, y: innerHeight / 2 }, cur = { ...pos };
  addEventListener('mousemove', e => { pos.x = e.clientX; pos.y = e.clientY; });
  gsap.ticker.add(() => {
    cur.x += (pos.x - cur.x) * .2; cur.y += (pos.y - cur.y) * .2;
    cursor.style.transform = `translate3d(${cur.x}px,${cur.y}px,0)`;
  });
  document.addEventListener('mouseover', e => {
    const t = e.target.closest('[data-cursor]');
    if (t) { cLabel.textContent = t.dataset.cursor; cursor.classList.add('is-big'); }
    else if (e.target.closest('a,button')) { cursor.classList.remove('is-big'); cursor.classList.add('is-hide'); }
    else cursor.classList.remove('is-big', 'is-hide');
  });
  document.addEventListener('mouseleave', () => cursor.classList.add('is-hide'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('is-hide'));
}

/* ---------- render list for current filter ---------- */
let cardTriggers = [];
function renderWork(animate = true) {
  const list = P.filter(p => p.group === filter);
  cardsEl.innerHTML = list.map(cardHTML).join('');
  watchVideos(cardsEl);
  track.innerHTML = list.map(p => `<a class="tab" href="#p-${p.id}" data-id="${p.id}">${p.tab}<b>${pad(p.n)}</b></a>`).join('');
  document.querySelector('.work__title-in').textContent = filter === 'agency' ? 'Agency Work' : 'Music Work';
  document.querySelector('.work__count').textContent = pad(list.length);
  document.querySelector('.work__where').textContent = filter === 'agency' ? 'Ogilvy Spain — Barcelona · Paris' : 'Hechos por amor al arte';
  document.querySelectorAll('.hdr__mode button').forEach(b => b.classList.toggle('is-active', b.dataset.filter === filter));

  cardsEl.querySelectorAll('.card').forEach(card => {
    const panel = card.querySelector('.card__panel');
    card.addEventListener('mousemove', e => {
      const r = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      panel.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
    card.addEventListener('click', () => openProject(card.dataset.id, card));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(card.dataset.id, card); } });
  });

  cardTriggers.forEach(t => t.kill()); cardTriggers = [];
  const tabs = [...track.querySelectorAll('.tab')];
  tabs[0] && tabs[0].classList.add('is-active');
  list.forEach((p, i) => {
    cardTriggers.push(ScrollTrigger.create({
      trigger: `#p-${p.id}`, start: 'top 60%', end: 'bottom 60%',
      onToggle: s => {
        if (!s.isActive) return;
        tabs.forEach(t => t.classList.toggle('is-active', t.dataset.id === p.id));
        const tr = document.querySelector('.tabs'), t = tabs[i];
        if (tr.scrollWidth > tr.clientWidth) tr.scrollTo({ left: t.offsetLeft - tr.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' });
      }
    }));
  });
  if (!REDUCED && animate) animateCards();
  ScrollTrigger.refresh();
}

function animateCards() {
  const cards = [...cardsEl.querySelectorAll('.card')];
  gsap.set('.work__title-in, .work__sub', { clearProps: 'opacity,transform' });
  gsap.from('.work__title-in', { yPercent: 110, duration: 1.1, ease: 'expo.out' });
  gsap.from('.work__sub, .tab', { opacity: 0, y: 10, duration: .9, ease: 'expo.out', stagger: .03 });
  cards.forEach((card, i) => {
    const inView = card.getBoundingClientRect().top < innerHeight;
    const tl = gsap.timeline(inView ? { delay: .12 + i * .12 } : { scrollTrigger: { trigger: card, start: 'top 88%' } });
    if (!inView) cardTriggers.push(tl.scrollTrigger);
    tl.from(card, { clipPath: 'inset(0 0 100% 0 round 4px)', duration: 1.3, ease: 'expo.inOut' })
      .from(card.querySelector('.card__media img'), { scale: 1.5, duration: 1.8, ease: 'expo.out' }, .25)
      .from(card.querySelector('.card__blur'), { scale: 2.4, opacity: 0, duration: 1.8, ease: 'expo.out' }, .3)
      .from(card.querySelectorAll('.card__title .t > span'), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .06 }, .5)
      .from(card.querySelectorAll('.card__av img, .card__icons span, .card .pill'), { opacity: 0, y: 12, duration: .9, ease: 'expo.out', stagger: .05 }, .65);
    const par = gsap.fromTo(card.querySelector('.card__media img'), { yPercent: -5 }, { yPercent: 5, ease: 'none', immediateRender: false, scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
    cardTriggers.push(par.scrollTrigger);
  });
}

function setFilter(f) {
  if (f === filter && currentView === 'work') return;
  const go = () => { filter = f; scrollTo(null, true); renderWork(true); };
  if (currentView !== 'work') { switchView('work', () => { filter = f; renderWork(true); }); return; }
  if (REDUCED) return go();
  gsap.to('.cards .card, .work__title-in, .tab', { opacity: 0, y: -20, duration: .45, ease: 'power3.in', stagger: .03, onComplete: go });
}
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));
document.querySelector('.tabs__next').addEventListener('click', () => {
  const tabs = [...track.querySelectorAll('.tab')];
  const i = tabs.findIndex(t => t.classList.contains('is-active'));
  scrollTo(tabs[(i + 1) % tabs.length].getAttribute('href'));
});
document.addEventListener('click', e => {
  const t = e.target.closest('.tab'); if (!t) return;
  e.preventDefault(); scrollTo(t.getAttribute('href'));
});

/* ---------- views: work / about ---------- */
let currentView = 'work';
let aboutBuilt = false, aboutTriggers = [];
const curtain = document.createElement('div'); curtain.className = 'curtain'; document.body.appendChild(curtain);
const aboutBtn = document.querySelector('.hdr__about');

function switchView(v, after) {
  if (v === currentView) { after && after(); scrollTo(null); return; }
  const swap = () => {
    document.querySelectorAll('.view').forEach(el => el.classList.toggle('is-active', el.id === v));
    currentView = v;
    document.body.dataset.view = v;
    aboutBtn.querySelector('.lbl').textContent = v === 'about' ? 'Work' : 'About';
    aboutBtn.querySelector('.plus').textContent = v === 'about' ? '←' : '+';
    aboutBtn.setAttribute('href', v === 'about' ? '#work' : '#about');
    aboutBtn.dataset.view = v === 'about' ? 'work' : 'about';
    document.querySelector('.tabs').style.visibility = v === 'about' ? 'hidden' : '';
    history.replaceState(null, '', v === 'about' ? '#about' : location.pathname);
    scrollTo(null, true);
    if (v === 'about') buildAbout(); else { aboutTriggers.forEach(t => t.kill()); aboutTriggers = []; }
    if (after) after(); else if (v === 'work') renderWork(true);
    ScrollTrigger.refresh();
  };
  if (REDUCED) return swap();
  gsap.timeline()
    .fromTo(curtain, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .6, ease: 'expo.inOut' })
    .add(swap)
    .to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: 'expo.inOut' }, '+=.05');
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-view]'); if (!a) return;
  e.preventDefault(); switchView(a.dataset.view);
});

/* ---------- about choreography ---------- */
const mq = document.querySelector('.marquee__inner'); mq.innerHTML += mq.innerHTML;
let mx = 0, mdir = 1;
gsap.ticker.add(() => {
  if (currentView !== 'about') return;
  const v = lenis ? lenis.velocity : 0;
  if (v) mdir = v > 0 ? 1 : -1;
  mx -= (0.6 + Math.min(Math.abs(v) * .35, 14)) * mdir;
  const w = mq.scrollWidth / 2;
  if (w) { if (mx <= -w) mx += w; if (mx > 0) mx -= w; }
  mq.style.transform = `translate3d(${mx}px,0,0)`;
});
const titleWords = splitWords(document.querySelector('.about__title'));
const footWords = splitWords(document.querySelector('.contact__logo'));
function buildAbout() {
  if (REDUCED) return;
  aboutTriggers.forEach(t => t.kill()); aboutTriggers = [];
  const add = tw => { if (tw.scrollTrigger) aboutTriggers.push(tw.scrollTrigger); return tw; };
  gsap.from('.about__label', { opacity: 0, y: 10, duration: .8, delay: .5 });
  gsap.from(titleWords, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: .045, delay: .55 });
  gsap.from('.about__photo-in', { clipPath: 'inset(0 100% 0 0)', duration: 1.6, ease: 'expo.inOut', delay: .8 });
  add(gsap.fromTo('.about__photo img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about__photo', start: 'top bottom', end: 'bottom top', scrub: true } }));
  document.querySelectorAll('.about__text .fade').forEach(p => {
    add(gsap.from(p, { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 92%', onEnter: () => p.classList.add('is-in') } }));
  });
  const dist = () => Math.min(innerWidth * .28, 420);
  const duo = gsap.timeline({ scrollTrigger: { trigger: '.duo', start: 'top top', end: 'bottom bottom', scrub: 1 } });
  duo.fromTo('.duo__c.c1', { x: () => -dist(), rotate: -8 }, { x: () => -dist() * .32, rotate: 0, ease: 'none' }, 0)
     .fromTo('.duo__c.c2', { x: () => dist(), rotate: 8 }, { x: () => dist() * .32, rotate: 0, ease: 'none' }, 0)
     .fromTo('.duo__line.l1', { xPercent: -30, opacity: .2 }, { xPercent: 0, opacity: 1, ease: 'none' }, 0)
     .fromTo('.duo__line.l2', { xPercent: 30, opacity: .2 }, { xPercent: 0, opacity: 1, ease: 'none' }, 0);
  aboutTriggers.push(duo.scrollTrigger);
  add(gsap.from(footWords, { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.contact__logo', start: 'top 95%' } }));
  add(gsap.from('.person', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.contact__grid', start: 'top 88%' } }));
}

/* ---------- preloader ---------- */
function preload() {
  const first = P.filter(p => p.group === 'agency').slice(0, 3).map(img);
  let done = 0;
  const count = document.querySelector('.loader__count');
  const bar = document.querySelector('.loader__bar i');
  const prog = { v: 0 };
  const setP = () => { count.textContent = String(Math.round(prog.v)).padStart(3, '0'); bar.style.transform = `scaleX(${prog.v / 100})`; };
  return new Promise(res => {
    if (REDUCED) { document.querySelector('.loader').remove(); return res(); }
    gsap.fromTo('.loader__logo .ch', { y: '110%' }, { y: '0%', duration: 1.1, ease: 'expo.out', stagger: .045, delay: .15 });
    const tick = () => gsap.to(prog, { v: Math.max(prog.v, (done / first.length) * 100), duration: .6, ease: 'power2.out', onUpdate: setP });
    const minTime = new Promise(r => setTimeout(r, 1400));
    const loads = first.map(s => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => { done++; tick(); r(); }; i.src = s; }));
    Promise.all([minTime, Promise.all(loads), document.fonts ? document.fonts.ready : 0]).then(() => {
      gsap.to(prog, { v: 100, duration: .4, onUpdate: setP });
      gsap.timeline({ delay: .4, onComplete: () => document.querySelector('.loader').remove() })
        .to('.loader__logo .ch', { y: '-110%', duration: .7, ease: 'expo.in', stagger: .025 })
        .to('.loader__meta, .loader__bar', { opacity: 0, duration: .3 }, '<')
        .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=.15')
        .add(res, '-=.7');
    });
  });
}

/* ---------- project overlay ---------- */
const ov = document.querySelector('.project');
const ovIn = ov.querySelector('.project__inner');
let openId = null, lastFocus = null, ovTriggers = [];

function galleryHTML(p) {
  const list = p.imgs.filter((_, k) => k !== p.card - 1);
  const out = []; let i = 0, land = 0;
  const L = r => r >= 1.2, B = r => r >= 2.4;
  while (i < list.length) {
    const a = list[i], b = list[i + 1], c = list[i + 2];
    if (B(a.r)) { out.push([a, 's12']); i++; continue; }
    if (!L(a.r)) {
      if (b && !L(b.r) && c && !L(c.r)) { out.push([a, 's4'], [b, 's4 push'], [c, 's4']); i += 3; continue; }
      if (b && !L(b.r)) { out.push([a, 's5'], [b, 's5 push']); i += 2; continue; }
      if (b && L(b.r) && !B(b.r)) { out.push([a, 's4'], [b, 's8']); i += 2; continue; }
      out.push([a, 's6']); i++; continue;
    }
    land++;
    if (b && !L(b.r)) { out.push([a, 's8'], [b, 's4 push']); i += 2; continue; }
    if (land % 3 === 1 || !b || B(b.r)) { out.push([a, 's12']); i++; continue; }
    const pair = land % 2 ? ['s7', 's5 push'] : ['s5', 's7 push'];
    out.push([a, pair[0]], [b, pair[1]]); i += 2;
  }
  return out.map(([im, cls]) => `<figure class="${cls}"><img src="${im.src}" alt="${p.title}" loading="lazy"></figure>`).join('');
}

function projectHTML(p) {
  const same = P.filter(x => x.group === p.group);
  const next = same[(same.indexOf(p) + 1) % same.length];
  const sheet = p.sheet.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const quotes = p.quotes ? `<div class="p-quotes">${p.quotes.map((q, k) => `<div class="p-quote"><img src="${p.imgs[(k + 1) % p.imgs.length].src}" alt="" aria-hidden="true"><p>“${q[0]}”</p><span class="mono">${q[1]}</span></div>`).join('')}</div>` : '';
  const stats = p.stats ? `<div class="p-stats">${p.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>` : '';
  const extra = p.extra ? `<div class="p-extra"><h5>${p.extra.h}</h5><div style="grid-column:6/-1">${p.extra.p.map(x => `<p>${x}</p>`).join('')}</div></div>` : '';
  const fun = p.funfact ? `<p class="p-funfact">${p.funfact}</p>` : '';
  return `
  <section class="p-hero">
    <img class="p-hero__img" src="${img(p)}" alt="">${p.videos.length && p.videos[0].r > 1 ? loopVid(p.videos[0], 'p-hero__vid', img(p)) : ''}
    <div class="p-hero__txt">
      <h2 class="p-hero__title">${p.title}</h2>
      <p class="p-hero__meta mono"><b>${p.campaign}</b><br>${p.line4}<br>${p.chip}</p>
    </div>
  </section>
  <section class="p-body">
    <p class="p-lede">${p.lede}</p>
    <div class="p-info"><h4>Project info</h4>${p.info.map(x => `<p>${x}</p>`).join('')}</div>
    <div class="p-sheet"><h4>Ficha</h4><dl>${sheet}</dl></div>
    ${stats}${quotes}${extra}${fun}
  </section>
  ${p.videos.length ? `<section class="p-films ${p.videos[0].r < 1 ? 'is-vertical' : ''}"><h4 class="mono">${p.videos.length > 1 ? 'Vídeos' : 'Vídeo'} — ${pad(p.videos.length)}</h4><div class="p-films__grid">${p.videos.map(v => `<figure class="p-film"><video src="${v.src}" poster="${v.poster}" muted loop playsinline preload="none" data-autoplay></video><button class="p-film__sound mono" aria-label="Activar sonido">♪ Sonido off</button><figcaption class="mono">${v.label}</figcaption></figure>`).join('')}</div></section>` : ''}
  <section class="p-gallery">${galleryHTML(p)}</section>
  <a class="p-next" href="#p-${next.id}" data-next="${next.id}" data-cursor="Siguiente">
    <span class="mono">Siguiente proyecto — ${pad(next.n)}</span>
    <strong>${next.title}</strong>
    <img src="${img(next)}" alt="">
  </a>`;
}

function openProject(id, fromCard) {
  const p = P.find(x => x.id === id); if (!p) return;
  lastFocus = document.activeElement;
  openId = id;
  ovIn.innerHTML = projectHTML(p);
  watchVideos(ovIn);
  ov.scrollTop = 0;
  ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false');
  lenis && lenis.stop();
  document.documentElement.style.overflow = 'hidden';
  history.replaceState(null, '', '#' + id);
  const heroImg = ovIn.querySelector('.p-hero__img');
  const words = splitWords(ovIn.querySelector('.p-hero__title'));
  if (REDUCED) { gsap.set(ov, { clipPath: 'inset(0 0 0% 0)' }); afterOpen(); return; }
  const tl = gsap.timeline({ onComplete: afterOpen });
  const src = fromCard && fromCard.querySelector('.card__media img');
  if (src) {
    const r = src.parentElement.getBoundingClientRect();
    const fly = document.createElement('img'); fly.src = src.src; fly.className = 'fly';
    Object.assign(fly.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(fly);
    gsap.set(ov, { clipPath: 'inset(0 0 100% 0)' });
    tl.to(fly, { left: 0, top: 0, width: innerWidth, height: innerHeight * .88, borderRadius: 0, duration: 1.1, ease: 'expo.inOut' })
      .set(ov, { clipPath: 'inset(0 0 0% 0)' })
      .add(() => fly.remove());
  } else {
    tl.fromTo(ov, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'expo.inOut' });
  }
  tl.from(words, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .05 }, '-=.15')
    .from('.p-hero__meta, .project__close', { opacity: 0, y: 16, duration: .8, ease: 'expo.out' }, '<.2')
    .fromTo(heroImg, { scale: 1.08 }, { scale: 1, duration: 2, ease: 'expo.out' }, '<-.4');
}

function afterOpen() {
  ov.querySelector('.project__close').focus({ preventScroll: true });
  ovTriggers.forEach(t => t.kill()); ovTriggers = [];
  if (REDUCED) return;
  const st = (el) => { const t = gsap.from(el, { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, scroller: ov, start: 'top 90%' } }); ovTriggers.push(t.scrollTrigger); };
  ov.querySelectorAll('.p-lede, .p-info, .p-sheet, .p-stats, .p-extra, .p-funfact, .p-quote').forEach(st);
  ov.querySelectorAll('.p-film').forEach(st);
  ov.querySelectorAll('.p-gallery figure').forEach(f => {
    const t = gsap.timeline({ scrollTrigger: { trigger: f, scroller: ov, start: 'top 92%' } });
    t.from(f, { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.inOut' }).to(f.querySelector('img'), { scale: 1, duration: 1.8, ease: 'expo.out' }, .2);
    ovTriggers.push(t.scrollTrigger);
  });
  const hp = gsap.to('.p-hero__img', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.p-hero', scroller: ov, start: 'top top', end: 'bottom top', scrub: true } });
  ovTriggers.push(hp.scrollTrigger);
  ScrollTrigger.refresh();
}

function closeProject() {
  if (!openId) return;
  const id = openId; openId = null;
  const done = () => {
    ovTriggers.forEach(t => t.kill()); ovTriggers = [];
    ovIn.querySelectorAll('video').forEach(v => { vio.unobserve(v); v.pause(); v.removeAttribute('src'); v.load(); });
    ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true'); ovIn.innerHTML = '';
    document.documentElement.style.overflow = '';
    lenis && lenis.start();
    history.replaceState(null, '', location.pathname);
    const c = document.getElementById('p-' + id); (c || lastFocus)?.focus?.({ preventScroll: true });
  };
  if (REDUCED) return done();
  gsap.to(ov, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut', onComplete: done });
}
ov.querySelector('.project__close').addEventListener('click', closeProject);
ov.addEventListener('click', e => {
  const btn = e.target.closest('.p-film__sound') || (e.target.closest('.p-film video') && e.target.closest('.p-film').querySelector('.p-film__sound'));
  if (!btn) return;
  const v = btn.closest('.p-film').querySelector('video');
  const on = v.muted;
  ov.querySelectorAll('video').forEach(o => { o.muted = true; });
  ov.querySelectorAll('.p-film__sound').forEach(b => { b.textContent = '♪ Sonido off'; b.classList.remove('is-on'); });
  if (on) { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); btn.textContent = '♪ Sonido on'; btn.classList.add('is-on'); }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && openId) closeProject(); });
ov.addEventListener('click', e => {
  const n = e.target.closest('[data-next]'); if (!n) return;
  e.preventDefault();
  const id = n.dataset.next;
  gsap.to(ovIn, { opacity: 0, y: -40, duration: .5, ease: 'power2.in', onComplete: () => {
    gsap.set(ovIn, { opacity: 1, y: 0 });
    openId = null; ovTriggers.forEach(t => t.kill());
    const card = document.getElementById('p-' + id);
    if (card) scrollTo(card, true);
    openProject(id, null);
  } });
});

/* ---------- go ---------- */
renderWork(false);
preload().then(() => {
  document.body.classList.remove('is-loading');
  lenis && lenis.start();
  const h = location.hash.slice(1);
  const proj = P.find(p => p.id === h);
  if (h === 'about') { switchView('about'); return; }
  if (proj && proj.group !== filter) { filter = proj.group; renderWork(false); }
  if (!REDUCED) animateCards();
  if (proj) setTimeout(() => openProject(h, null), 700);
});
addEventListener('load', () => ScrollTrigger.refresh());
})();
