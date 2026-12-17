/* Router y eventos. Un solo listener por tipo gracias a la delegación. */

const App = (() => {
  const root = document.getElementById('app');
  const state = { q: '', cat: 'todos', zoom: 1 };
  let lastProject = null;

  const route = () => {
    const raw = location.hash.replace(/^#\/?/, '');
    const [seg, id] = raw.split('/');
    return { seg: seg || 'home', id: Number(id) };
  };

  function render() {
    closePreview();
    const { seg, id } = route();
    const project = seg === 'p' ? PROJECT_BY_ID[id] : null;
    let html;

    if (project) {
      if (lastProject !== id) {
        state.zoom = 1;
        lastProject = id;
      }
      html = Views.detail(project);
    } else if (seg === 'progreso') {
      html = Views.progress();
    } else if (seg === 'kit') {
      html = Views.kit();
    } else {
      html = Views.home(state);
    }

    root.innerHTML = html;
    animate(root.firstElementChild);
    markNav(project ? 'home' : seg);
    applyZoom();
  }

  function animate(el) {
    if (!el) return;
    el.classList.remove('enter');
    void el.offsetWidth;
    el.classList.add('enter');
  }

  function markNav(view) {
    document.querySelectorAll('[data-nav]').forEach(a =>
      a.classList.toggle('on', a.dataset.nav === view));
  }

  /* Actualiza solo la rejilla: el buscador no pierde el foco. */
  function refreshHome() {
    const grid = document.getElementById('grid');
    if (!grid) return;
    grid.innerHTML = Views.grid(state);
    document.querySelectorAll('[data-cat]').forEach(b =>
      b.classList.toggle('on', b.dataset.cat === state.cat));
  }

  /* ---------- Zoom de los bloques de MakeCode ---------- */

  const ZOOM_MIN = 1;
  const ZOOM_MAX = 2;
  const ZOOM_STEP = 0.05;

  function applyZoom() {
    const fig = document.querySelector('.code-shot');
    if (!fig) return;
    const img = fig.querySelector('img');
    fig.dataset.zoom = state.zoom;
    fig.classList.toggle('zoomed', state.zoom > ZOOM_MIN);
    if (img) img.style.width = (state.zoom * 100) + '%';
    const level = document.querySelector('[data-zoom-level]');
    if (level) level.textContent = Math.round(state.zoom * 100) + ' %';
    const out = document.querySelector('[data-action="zoom-out"]');
    const inn = document.querySelector('[data-action="zoom-in"]');
    if (out) out.disabled = state.zoom <= ZOOM_MIN;
    if (inn) inn.disabled = state.zoom >= ZOOM_MAX;
  }

  function zoomBy(delta) {
    const next = Math.round((state.zoom + delta) * 100) / 100;
    state.zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
    applyZoom();
  }

  /* ---------- Vista previa a pantalla completa ---------- */

  function openPreview(src) {
    closePreview();
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = `<img src="${src}" alt="">`;
    box.addEventListener('click', e => { if (e.target === box) closePreview(); });
    document.body.appendChild(box);
  }

  function closePreview() {
    document.querySelectorAll('.lightbox').forEach(el => el.remove());
  }

  root.addEventListener('click', e => {
    const open = e.target.closest('[data-open]');
    if (open) return void (location.hash = '#/p/' + open.dataset.open);

    const cat = e.target.closest('[data-cat]');
    if (cat) {
      state.cat = cat.dataset.cat;
      return void refreshHome();
    }

    const act = e.target.closest('[data-action]');
    if (!act) return;

    switch (act.dataset.action) {
      case 'back': location.hash = '#/'; break;
      case 'preview': openPreview(act.dataset.src); break;
      case 'zoom-in': zoomBy(ZOOM_STEP); break;
      case 'zoom-out': zoomBy(-ZOOM_STEP); break;
      case 'zoom-fit':
        state.zoom = ZOOM_MIN;
        applyZoom();
        break;
      case 'reset': Store.reset(); render(); break;
    }
  });

  root.addEventListener('change', e => {
    const cb = e.target.closest('[data-action="done"]');
    if (cb) Store.set(Number(cb.dataset.id), cb.checked);
  });

  root.addEventListener('input', e => {
    if (e.target.id !== 'q') return;
    state.q = e.target.value;
    refreshHome();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closePreview(); return; }
    if (!location.hash.startsWith('#/p/')) return;
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomBy(ZOOM_STEP); }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomBy(-ZOOM_STEP); }
    if (e.key === '0') { e.preventDefault(); state.zoom = ZOOM_MIN; applyZoom(); }
  });

  window.addEventListener('hashchange', render);

  render();
  return { state };
})();
