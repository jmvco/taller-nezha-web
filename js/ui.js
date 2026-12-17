/* Helpers de presentación. Nada de lógica de negocio aquí. */

const UI = (() => {
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  const esc = s => String(s).replace(/[&<>"']/g, c => ESCAPES[c]);

  const norm = s => String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const stars = n => '●'.repeat(n) + '○'.repeat(Math.max(0, 3 - n));

  const catLabel = id => (CATS.find(c => c.id === id) || CATS[0]).label;

  function card(p) {
    const done = Store.has(p.id) ? '<span class="done">✓ hecho</span>' : '';
    return `
      <button class="card" data-open="${p.id}">
        <span class="thumb" aria-hidden="true">
          <img src="${heroImage(p)}" alt="" loading="lazy" decoding="async"
               onerror="this.remove()">
          <span class="ph">${p.emoji}</span>
        </span>
        <span class="card-body">
          <span class="case">Caso ${String(p.id).padStart(2, '0')}</span>
          <span class="name">${esc(p.name)}</span>
          <span class="meta">
            <span class="dots" aria-label="Dificultad ${p.level} de 3">${stars(p.level)}</span>
            <span>${p.time} min</span>
            ${done}
          </span>
        </span>
      </button>`;
  }

  function empty(text) {
    return `<p class="empty">${esc(text)}</p>`;
  }

  return { esc, norm, stars, catLabel, card, empty };
})();
