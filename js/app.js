/* =====================================================================
 * Portafolio comercial · Iván Rojas Robles
 * Sitio 100% estático (GitHub Pages). Módulos: CONFIG, PROJECTS,
 * Portafolio, Servicios, Cotizador (folio), Modal CV, UI.
 * ===================================================================== */
'use strict';

/* ---------- CONFIG ---------- */
const CONFIG = {
  whatsappNumber: '522225262097',
  email: 'ivan.rojas.mec@gmail.com',
  year: 2026,
};

/* =====================================================================
 * PROJECTS: edita este arreglo para agregar nuevas demos.
 * category: "sistemas" | "web" | "iot"
 * image: ruta a una captura (ej. "assets/trucksystem.png") o "" para placeholder
 * link: URL de la demo, o "" para mostrar "Ver Detalles"
 * ===================================================================== */
const PROJECTS = [
  {
    title: 'TrackSystem',
    category: 'sistemas',
    problem: 'Controlar inventario y ubicaciones en almacén con hojas de cálculo genera errores y pérdida de tiempo.',
    solution: 'Sistema de gestión de inventario y rastreo de ubicaciones en almacén, con persistencia ligera.',
    tech: ['C++', 'Python', 'Persistencia ligera'],
    image: '',
    link: '',
  },
  {
    title: 'Panel Web IoT en Tiempo Real',
    category: 'iot',
    problem: 'Monitorear y controlar hardware requiere estar físicamente junto al equipo.',
    solution: 'Interfaz web responsiva para monitorear estado y controlar hardware desde Android y Windows vía red local.',
    tech: ['ESP32', 'HTML/CSS/JS', 'Red local'],
    image: '',
    link: '',
  },
  {
    title: 'Cocina Tita',
    category: 'web',
    problem: 'Un negocio de comida necesitaba una forma sencilla de mostrar su menú y recibir pedidos sin depender de mensajes dispersos.',
    solution: 'Aplicación para Cocina Tita con menú claro, interfaz simple para el cliente y pedidos organizados. (Edita este texto con los detalles reales.)',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '', // ej. 'assets/cocina-tita.png'
    link: '',  // ej. URL de la demo
  },
  /* ---- Plantillas listas para editar ---- */
  {
    title: 'Próximo proyecto web comercial',
    category: 'web',
    problem: 'Describe aquí el problema del cliente.',
    solution: 'Describe aquí la solución entregada y sus resultados.',
    tech: ['HTML', 'Tailwind', 'JavaScript'],
    image: '',
    link: '',
  },
  {
    title: 'Próxima app / sistema a medida',
    category: 'web',
    problem: 'Describe aquí el problema del cliente.',
    solution: 'Describe aquí la solución entregada y sus resultados.',
    tech: ['App', 'Dashboard', 'API'],
    image: '',
    link: '',
  },
];

const FILTERS = [
  { key: 'all', label: 'Todos' },
  { key: 'sistemas', label: 'Sistemas & Logística' },
  { key: 'web', label: 'Web & Apps' },
  { key: 'iot', label: 'Interfaces & IoT' },
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- PORTAFOLIO ---------- */
function projectCard(p) {
  const shot = p.image
    ? `<img src="${esc(p.image)}" alt="Captura de ${esc(p.title)}" loading="lazy">`
    : 'Espacio para captura';
  const action = p.link
    ? `<a href="${esc(p.link)}" target="_blank" rel="noopener" class="text-cyan-300 text-sm font-semibold hover:text-emerald-300">Ver Demo →</a>`
    : `<button type="button" data-service="${p.category === 'sistemas' ? 'Sistema de Logística/Control' : p.category === 'iot' ? 'App/Interfaz' : 'Página Web'}" class="svc-btn !mt-0 !pt-0">Ver Detalles / Cotizar algo similar →</button>`;
  return `
  <article class="card fade-in">
    <div class="shot">${shot}</div>
    <h3 class="text-lg font-bold text-white mt-5">${esc(p.title)}</h3>
    <p class="mt-3 text-sm"><span class="text-red-300 font-semibold">Problema:</span> <span class="text-slate-400">${esc(p.problem)}</span></p>
    <p class="mt-2 text-sm"><span class="text-emerald-300 font-semibold">Solución:</span> <span class="text-slate-400">${esc(p.solution)}</span></p>
    <div class="mt-3 flex flex-wrap gap-1.5">${p.tech.map((t) => `<span class="tech">${esc(t)}</span>`).join('')}</div>
    <div class="mt-5 pt-4 border-t border-line">${action}</div>
  </article>`;
}

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  $('#projectGrid').innerHTML = list.length
    ? list.map(projectCard).join('')
    : '<p class="text-slate-500">Pronto habrá proyectos en esta categoría.</p>';
}

function initPortfolio() {
  const box = $('#filters');
  box.innerHTML = FILTERS.map((f, i) =>
    `<button type="button" role="tab" class="chip" data-filter="${f.key}" aria-selected="${i === 0}">${f.label}</button>`).join('');
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    $$('[data-filter]', box).forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderProjects(btn.dataset.filter);
  });
  renderProjects();
}

/* ---------- Pre-selección de servicio en el cotizador ---------- */
function initServiceButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-service]');
    if (!btn) return;
    $('#qService').value = btn.dataset.service;
    $('#cotizar').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('#qName').focus({ preventScroll: true }), 600);
  });
}

/* =====================================================================
 * COTIZADOR
 * ===================================================================== */

/** Folio único SOL-2026-XXXX: timestamp (base36) + aleatorios criptográficos. */
function generateFolio() {
  const ts = Date.now().toString(36).toUpperCase().slice(-3);
  const rnd = new Uint8Array(2);
  (window.crypto || window.msCrypto).getRandomValues(rnd);
  const rs = [...rnd].map((n) => (n % 36).toString(36)).join('').toUpperCase();
  return `SOL-${CONFIG.year}-${ts}${rs}`.slice(0, 15);
}

function buildWhatsappUrl(r) {
  const msg =
`Hola Iván, quiero enviar una solicitud de cotización.

*Folio:* ${r.folio}
*Fecha:* ${r.date}
*Servicio:* ${r.service}
*Cliente/Negocio:* ${r.name}
*Urgencia:* ${r.urgency}
*Detalles:* ${r.description}`;
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/* ---------------------------------------------------------------------
 * PUNTO DE INTEGRACIÓN FUTURO (backend)
 * Aquí se conectará:
 *  1) Supabase: POST a tabla `solicitudes` (folio, servicio, nombre,
 *     descripción, urgencia, estatus, created_at) con el cliente
 *     `supabase-js` y la anon key (Row Level Security: solo INSERT).
 *     Ej: await supabase.from('solicitudes').insert([request]);
 *  2) Stripe / Mercado Pago: crear una sesión de checkout desde una
 *     Edge Function de Supabase usando el folio como `reference` para
 *     cobrar el apartado, y redirigir a la URL de pago devuelta.
 * Mientras tanto la función solo devuelve la solicitud sin persistirla.
 * --------------------------------------------------------------------- */
async function persistRequest(request) {
  // TODO(Supabase + Stripe/Mercado Pago): ver comentario superior.
  return request;
}

function initQuoter() {
  const form = $('#quoteForm');
  const err = $('#formError');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#qName').value.trim();
    const description = $('#qDesc').value.trim();
    if (!name || !description) {
      err.textContent = 'Por favor completa tu nombre/negocio y la descripción.';
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');

    const request = await persistRequest({
      folio: generateFolio(),
      date: new Date().toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' }),
      service: $('#qService').value,
      name,
      description,
      urgency: form.querySelector('input[name="qUrgency"]:checked').value,
      status: 'PENDIENTE DE CONFIRMACIÓN',
    });

    $('#rFolio').textContent = request.folio;
    $('#rDate').textContent = request.date;
    $('#rService').textContent = request.service;
    $('#rName').textContent = request.name;
    $('#rUrgency').textContent = request.urgency;
    $('#rDesc').textContent = request.description;
    $('#rWhatsapp').href = buildWhatsappUrl(request);

    const receipt = $('#receipt');
    receipt.classList.remove('hidden');
    receipt.classList.add('fade-in');
    receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

/* ---------- MODAL CV ---------- */
function initCvModal() {
  const modal = $('#cvModal');
  const open = () => { modal.classList.remove('hidden'); modal.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { modal.classList.add('hidden'); modal.classList.remove('open'); document.body.style.overflow = ''; };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-cv]')) { $('#mobileMenu').classList.add('hidden'); open(); }
    else if (e.target.closest('[data-close-cv]')) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ---------- UI: menú móvil y contadores ---------- */
function initUI() {
  const btn = $('#menuBtn');
  const menu = $('#mobileMenu');
  btn.addEventListener('click', () => {
    const hidden = menu.classList.toggle('hidden');
    btn.setAttribute('aria-expanded', String(!hidden));
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => menu.classList.add('hidden')));

  $$('[data-count]').forEach((el) => {
    const target = +el.dataset.count;
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min((now - start) / 1200, 1);
      el.textContent = Math.round(target * k);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initUI();
  initPortfolio();
  initServiceButtons();
  initQuoter();
  initCvModal();
});
