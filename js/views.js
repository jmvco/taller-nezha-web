/* Vistas: devuelven HTML. Sin listeners: el router usa delegación de eventos. */

const Views = (() => {
  const esc = UI.esc;

  /* ---------- Portada ---------- */

  function home(state) {
    const pct = Math.round(Store.count() / PROJECTS.length * 100);
    return `
      <section class="hero">
        <h1>Elige tu robot</h1>
        <p class="sub">32 proyectos con el kit Nezha V2. Toca una tarjeta para ver los pasos.</p>
        <div class="search">
          <span aria-hidden="true">🔍</span>
          <input id="q" type="search" placeholder="Busca un robot..." autocomplete="off"
                 aria-label="Buscar proyecto" value="${esc(state.q)}">
        </div>
      </section>

      <div class="chips" role="group" aria-label="Categorías">
        ${CATS.map(c => `
          <button class="chip ${state.cat === c.id ? 'on' : ''}" data-cat="${c.id}">
            ${c.icon ? c.icon + ' ' : ''}${c.label}
          </button>`).join('')}
      </div>

      <div id="grid" class="grid">${grid(state)}</div>

      <footer class="foot">
        <div class="foot-row">
          <span><b>${Store.count()}</b> de ${PROJECTS.length} completados</span>
          <span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
        </div>
      </footer>`;
  }

  function grid(state) {
    const list = filterProjects(state);
    if (!list.length) return UI.empty('No hay robots con ese nombre.');
    return list.map(UI.card).join('');
  }

  function filterProjects(state) {
    const q = UI.norm(state.q.trim());
    return PROJECTS.filter(p =>
      (state.cat === 'todos' || p.cat === state.cat) &&
      (!q || UI.norm(p.name).includes(q) || UI.norm(p.en).includes(q))
    );
  }

  /* ---------- Ficha de proyecto ---------- */

  function detail(p) {
    return `
      <div class="detail">
        <button class="back" data-action="back">◀ Volver</button>
        ${dhead(p)}
        <div id="panel" class="panel-host">${projectPanel(p)}</div>
      </div>`;
  }

  function dhead(p) {
    return `
      <header class="dhead">
        <h2><span aria-hidden="true">${p.emoji}</span> ${esc(p.name)}</h2>
        <p>${esc(p.en)}</p>
        <div class="badges">
          <span class="badge">Caso ${String(p.id).padStart(2, '0')}</span>
          <span class="badge">Dificultad ${p.level}/3</span>
          <span class="badge">${p.time} min</span>
          <span class="badge">${UI.catLabel(p.cat)}</span>
        </div>
      </header>`;
  }

  /* Ficha completa en una sola página: montaje, programación y reto. */
  function projectPanel(p) {
    const total = p.steps;
    const steps = stepsOf(p).map(i => `
      <section class="vstep">
        <div class="vimg">
          <img src="${stepImage(p, i)}" alt="Montaje del paso ${i + 1}"
               loading="lazy" decoding="async"
               onerror="this.remove(); this.parentElement.classList.add('broken')">
          <span class="ph" aria-hidden="true">${p.emoji}</span>
          <button class="expand" data-action="preview" data-src="${stepImage(p, i)}"
                  aria-label="Ver el paso ${i + 1} a pantalla completa">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
            </svg>
          </button>
        </div>
        <p class="step-num">PASO ${i + 1} DE ${total}</p>
        <p class="step-text">${esc(hintOf(p, i))}</p>
      </section>`).join('');

    return `
      <div class="panel vlist">
        ${steps}
        <div class="materials">
          <p class="step-num muted">MATERIALES</p>
          <div class="mats">
            ${materialsOf(p).map(m => `<span class="mat">${esc(m)}</span>`).join('')}
          </div>
        </div>
        <section class="vstep">
          <p class="step-num">PROGRAMACIÓN</p>
          <div class="code-body">${codeBody(p)}</div>
        </section>
        <section class="vstep">
          ${challengeBody(p)}
        </section>
      </div>`;
  }

  /* Contenido de programación (bloques + MakeCode). */
  function codeBody(p) {
    const code = codeOf(p);
    const stage = code
      ? `<div class="shot-wrap">
           <div class="shot-tools" role="group" aria-label="Zoom de los bloques">
             <button class="ztool" data-action="zoom-out" aria-label="Alejar">−</button>
             <span class="zlevel" data-zoom-level>100 %</span>
             <button class="ztool" data-action="zoom-in" aria-label="Acercar">+</button>
             <button class="ztool" data-action="zoom-fit" aria-label="Ajustar a la pantalla">Ajustar</button>
           </div>
           <figure class="code-shot" data-zoom="1">
             <img src="${code.img}" alt="Bloques de MakeCode del proyecto ${p.id}"
                  decoding="async">
           </figure>
         </div>`
      : `<div class="stage"><span class="ph" aria-hidden="true">🧩</span></div>
         <p class="stage-cap">Los bloques de este caso todavía no están disponibles.</p>`;

    const link = code
      ? `<a class="btn primary" href="${code.url}" target="_blank" rel="noopener">
           Abrir MakeCode 🚀
         </a>
         <p class="tiny">Se abre el proyecto con los bloques ya montados.
            Solo este paso necesita internet.</p>`
      : `<p class="tiny">Este caso todavía no tiene enlace de MakeCode.</p>`;

    return `
      ${stage}
      <div class="hint">
        <b>Programa:</b> ${esc(p.code)}<br>
        Abre MakeCode, añade la extensión <b>Nezha</b> y copia estos bloques.
      </div>
      ${link}`;
  }

  function challengeBody(p) {
    const done = Store.has(p.id);
    return `
      <p class="step-num">MISIÓN EXTRA</p>
      <p class="challenge">${esc(p.challenge)}</p>
      <label class="check">
        <input type="checkbox" data-action="done" data-id="${p.id}" ${done ? 'checked' : ''}>
        <span>He terminado este proyecto</span>
      </label>`;
  }

  /* ---------- Progreso ---------- */

  function progress() {
    const ids = Store.all();
    const total = PROJECTS.length;
    const pct = Math.round(ids.length / total * 100);
    const list = ids.map(id => PROJECT_BY_ID[id]).filter(Boolean);

    return `
      <div class="detail">
        <button class="back" data-action="back">◀ Volver</button>
        <header class="dhead">
          <h2>Mi progreso</h2>
          <p>${ids.length} de ${total} proyectos completados.</p>
        </header>

        <div class="panel">
          <div class="bar big" aria-hidden="true"><i style="width:${pct}%"></i></div>
          <p class="pct">${pct}%</p>

          ${list.length
            ? `<ul class="done-list">
                 ${list.map(p => `
                   <li>
                     <button class="link" data-open="${p.id}">
                       <span aria-hidden="true">${p.emoji}</span> ${esc(p.name)}
                     </button>
                     <span class="badge">${p.time} min</span>
                   </li>`).join('')}
               </ul>`
            : UI.empty('Todavía no has terminado ningún proyecto.')}

          <button class="btn danger" data-action="reset">Borrar progreso</button>
        </div>
      </div>`;
  }

  /* ---------- Guía del kit ---------- */

  function kit() {
    const ports = [
      ['M1 – M4', 'Motores de giro continuo', 'Rojo'],
      ['S1 – S4', 'Servomotores angulares', 'Azul'],
      ['J1 – J4', 'Sensores digitales e I2C', 'Amarillo']
    ];
    const sensors = [
      ['Ultrasonidos', 'Mide distancia en cm'],
      ['Choque', 'Detecta un golpe'],
      ['Línea', 'Detecta negro o blanco'],
      ['Potenciómetro', 'Gira y da un valor'],
      ['Humedad', 'Detecta agua']
    ];

    return `
      <div class="detail">
        <button class="back" data-action="back">◀ Volver</button>
        <header class="dhead">
          <h2>Guía del kit</h2>
          <p>Puertos, colores y sensores del Nezha V2.</p>
        </header>

        <div class="panel">
          <p class="step-num">PUERTOS Y COLORES</p>
          <table class="table">
            <thead><tr><th>Puerto</th><th>Qué conecta</th><th>Color</th></tr></thead>
            <tbody>
              ${ports.map(([p, d, c]) => `
                <tr><td><b>${p}</b></td><td>${d}</td><td>${c}</td></tr>`).join('')}
            </tbody>
          </table>

          <p class="step-num">SENSORES</p>
          <div class="mats">
            ${sensors.map(([n, d]) => `<span class="mat"><b>${n}</b> · ${d}</span>`).join('')}
          </div>

          <p class="step-num">CONSEJOS</p>
          <ul class="tips">
            <li>Carga la batería antes de cada clase.</li>
            <li>No fuerces el conector RJ11: entra solo en una posición.</li>
            <li>Comprueba el puerto antes de culpar al programa.</li>
            <li>Guarda las piezas por tipo al terminar.</li>
          </ul>
        </div>
      </div>`;
  }

  return { home, grid, detail, progress, kit, filterProjects };
})();
