/* Progreso del alumno. Guardado local, sin cuentas ni servidor. */

const Store = (() => {
  const KEY = 'nezha:progress:v1';
  let cache = null;

  function load() {
    if (cache) return cache;
    try {
      cache = new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
    } catch (e) {
      cache = new Set();
    }
    return cache;
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify([...cache]));
    } catch (e) { /* modo privado o sin permisos: seguimos en memoria */ }
  }

  return {
    has: id => load().has(id),
    set(id, on) {
      const s = load();
      on ? s.add(id) : s.delete(id);
      persist();
    },
    count: () => load().size,
    all: () => [...load()].sort((a, b) => a - b),
    reset() {
      cache = new Set();
      persist();
    }
  };
})();
