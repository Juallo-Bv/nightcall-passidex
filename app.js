(() => {
  'use strict';

  const STORAGE_KEY = 'nightcall_passidex_v1';
  const DATA_URL = './data/pasajeros.json';

  const DEFAULT_LOGROS = [
    { nombre: 'Une étoile', porcentaje: 2 },
    { nombre: 'Deux étoiles', porcentaje: 10 },
    { nombre: 'Trois étoiles', porcentaje: 25 },
    { nombre: 'Quatre étoiles', porcentaje: 50 },
    { nombre: 'Cinq étoiles', porcentaje: 75 },
    { nombre: 'Le Chauffeur', porcentaje: 98 }
  ];

  const I18N = {
    es: {
      export: 'Exportar',
      import: 'Importar',
      reset: 'Reiniciar',
      basisBase: 'Logros',
      basisGame: 'Total',
      searchPlaceholder: 'Buscar por nombre, número o texto de entrada...',
      filterAll: 'Todos',
      filterPending: 'Pendientes',
      filterComplete: 'Completados',
      filterNotes: 'Con notas',
      filterBug: 'Posible bug',
      viewGrid: 'Cuadrícula',
      viewCompact: 'Compacta',
      expandAll: 'Expandir',
      collapseAll: 'Colapsar',
      emptyState: 'No hay pasajeros que coincidan con tu búsqueda o filtro actual.',
      clearFilters: 'Limpiar filtros',
      confirmDefaultTitle: 'Confirmar acción',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      completeChip: 'Completo',
      bugTag: 'Bug',
      possibleBug: 'Posible bug',
      entriesHeading: 'Entradas Passidex',
      checkAll: 'Marcar todo',
      uncheckAll: 'Desmarcar todo',
      noEntries: 'Sin entradas cargadas aún en data/pasajeros.json.',
      notesLabel: 'Notas personales',
      notesPlaceholder: 'Pista, modo de juego o condición pendiente...',
      expandCard: (name) => `Expandir ${name}`,
      collapseCard: (name) => `Colapsar ${name}`,
      entriesBase: (done, base, total) => `${done} / ${base} para logros (de ${total} posibles)`,
      entriesBaseExtra: (done, base, extra, total) => `${done} / ${base} meta logros (+${extra} extra de ${total})`,
      entriesGame: (done, total) => `${done} / ${total} entradas`,
      passengersBase: (done, base, total) => `${done} / ${base} pasajeros completos (de ${total})`,
      passengersBaseExtra: (done, base, extra, total) => `${done} / ${base} pasajeros completos (+${extra} extra de ${total})`,
      passengersGame: (done, total) => `${done} / ${total} pasajeros completos`,
      tickTitle: (name, pct, req) => `${name} (${pct} · ~${req} entradas)`,
      badgeTitle: (req, pct, base) => `Meta aproximada: ${req} entradas (${pct}% de ${base})`,
      exportFilePrefix: 'progreso-nightcall',
      toastExported: 'Progreso exportado como JSON.',
      toastInvalidFormat: 'El archivo no tiene el formato esperado.',
      toastReadError: 'No se pudo leer el archivo JSON.',
      toastImported: 'Progreso importado correctamente.',
      toastReset: 'Progreso reiniciado.',
      toastSaveError: 'No se pudo guardar en localStorage.',
      importTitle: 'Importar progreso',
      importMsg: (c, n) => `Se reemplazarán tus marcas actuales por ${c} entradas marcadas y ${n} notas. ¿Continuar?`,
      importOk: 'Importar',
      resetTitle: 'Reiniciar todo el progreso',
      resetMsg: 'Se borrarán todas tus marcas y notas. Exporta antes si quieres respaldo.',
      resetOk: 'Sí, reiniciar',
      bannerStorage: 'Tu navegador restringe el almacenamiento local; el avance solo durará mientras la pestaña siga abierta.',
      bannerCatalog: 'No se pudo cargar data/pasajeros.json. Si lo abriste con doble clic (file://), ábrelo con un servidor local o en GitHub Pages.'
    },
    en: {
      export: 'Export',
      import: 'Import',
      reset: 'Reset',
      basisBase: 'Achievements',
      basisGame: 'Total',
      searchPlaceholder: 'Search by name, number, or entry text...',
      filterAll: 'All',
      filterPending: 'Pending',
      filterComplete: 'Completed',
      filterNotes: 'With notes',
      filterBug: 'Possible bug',
      viewGrid: 'Grid',
      viewCompact: 'Compact',
      expandAll: 'Expand',
      collapseAll: 'Collapse',
      emptyState: 'No passengers match your current search or filter.',
      clearFilters: 'Clear filters',
      confirmDefaultTitle: 'Confirm action',
      cancel: 'Cancel',
      confirm: 'Confirm',
      completeChip: 'Complete',
      bugTag: 'Bug',
      possibleBug: 'Possible bug',
      entriesHeading: 'Passidex Entries',
      checkAll: 'Check all',
      uncheckAll: 'Uncheck all',
      noEntries: 'No entries loaded yet in data/pasajeros.json.',
      notesLabel: 'Personal notes',
      notesPlaceholder: 'Clue, game mode, or pending condition...',
      expandCard: (name) => `Expand ${name}`,
      collapseCard: (name) => `Collapse ${name}`,
      entriesBase: (done, base, total) => `${done} / ${base} for achievements (of ${total} possible)`,
      entriesBaseExtra: (done, base, extra, total) => `${done} / ${base} achievement goal (+${extra} extra of ${total})`,
      entriesGame: (done, total) => `${done} / ${total} entries`,
      passengersBase: (done, base, total) => `${done} / ${base} passengers complete (of ${total})`,
      passengersBaseExtra: (done, base, extra, total) => `${done} / ${base} passengers complete (+${extra} extra of ${total})`,
      passengersGame: (done, total) => `${done} / ${total} passengers complete`,
      tickTitle: (name, pct, req) => `${name} (${pct} · ~${req} entries)`,
      badgeTitle: (req, pct, base) => `Approx. goal: ${req} entries (${pct}% of ${base})`,
      exportFilePrefix: 'nightcall-progress',
      toastExported: 'Progress exported as JSON.',
      toastInvalidFormat: 'The file does not have the expected format.',
      toastReadError: 'Could not read the JSON file.',
      toastImported: 'Progress imported successfully.',
      toastReset: 'Progress reset.',
      toastSaveError: 'Could not save to localStorage.',
      importTitle: 'Import progress',
      importMsg: (c, n) => `Your current progress will be replaced with ${c} checked entries and ${n} notes. Continue?`,
      importOk: 'Import',
      resetTitle: 'Reset all progress',
      resetMsg: 'All your checked entries and notes will be cleared. Export first if you want a backup.',
      resetOk: 'Yes, reset',
      bannerStorage: 'Your browser restricts local storage; progress will only last while this tab remains open.',
      bannerCatalog: 'Could not load data/pasajeros.json. If opened via double-click (file://), run a local server or open it on GitHub Pages.'
    }
  };

  function detectBrowserLang() {
    const lang = String(navigator.language || 'es').toLowerCase();
    return lang.startsWith('en') ? 'en' : 'es';
  }

  const state = {
    catalog: {
      meta: { totalEntradas: 428, totalLogros: 396, totalPasajeros: 89, totalPasajerosLogros: 75, logros: DEFAULT_LOGROS },
      pasajeros: []
    },
    validEntryIds: new Set(),
    progress: {
      checked: new Set(),
      notes: {},
      collapsed: new Set(),
      basis: 'base',
      lang: detectBrowserLang()
    },
    ui: {
      search: '',
      filter: 'all',
      view: 'grid',
      bannerKey: null
    }
  };

  let confirmCallback = null;
  const noteTimers = new Map();

  const el = {
    langEs: document.getElementById('lang-es'),
    langEn: document.getElementById('lang-en'),
    pctValue: document.getElementById('pct-value'),
    entriesCount: document.getElementById('entries-count'),
    passengersCount: document.getElementById('passengers-count'),
    basisBase: document.getElementById('basis-base'),
    basisGame: document.getElementById('basis-game'),
    basisBaseTotal: document.getElementById('basis-base-total'),
    basisGameTotal: document.getElementById('basis-game-total'),
    progressBar: document.getElementById('progress-bar'),
    progressFill: document.getElementById('progress-fill'),
    milestoneTicks: document.getElementById('milestone-ticks'),
    milestones: document.getElementById('milestones'),
    statusBanner: document.getElementById('status-banner'),
    searchInput: document.getElementById('search-input'),
    passengerList: document.getElementById('passenger-list'),
    emptyState: document.getElementById('empty-state'),
    btnClearFilters: document.getElementById('btn-clear-filters'),
    viewGrid: document.getElementById('view-grid'),
    viewCompact: document.getElementById('view-compact'),
    btnExpandAll: document.getElementById('btn-expand-all'),
    btnCollapseAll: document.getElementById('btn-collapse-all'),
    btnExport: document.getElementById('btn-export'),
    btnImport: document.getElementById('btn-import'),
    importFile: document.getElementById('import-file'),
    btnReset: document.getElementById('btn-reset'),
    confirmModal: document.getElementById('confirm-modal'),
    confirmTitle: document.getElementById('confirm-title'),
    confirmMessage: document.getElementById('confirm-message'),
    confirmCancel: document.getElementById('confirm-cancel'),
    confirmOk: document.getElementById('confirm-ok'),
    toastContainer: document.getElementById('toast-container')
  };

  function dict() {
    return I18N[state.progress.lang] || I18N.es;
  }

  function getEntryText(entry) {
    if (state.progress.lang === 'en' && entry.textoEn) {
      return entry.textoEn;
    }
    return entry.texto;
  }

  function normalizeText(value) {
    return String(value || '')
      .replace(/œ/gi, 'oe')
      .replace(/æ/gi, 'ae')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function slugify(value) {
    return normalizeText(value)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'pasajero';
  }

  function getInitials(name) {
    const clean = String(name || '?').trim();
    if (clean === '???') return '???';
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length === 0) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function showBannerKey(key) {
    state.ui.bannerKey = key;
    el.statusBanner.textContent = dict()[key] || '';
    el.statusBanner.hidden = false;
  }

  function hideBanner() {
    state.ui.bannerKey = null;
    el.statusBanner.hidden = true;
  }

  function applyLanguage() {
    const t = dict();
    document.documentElement.lang = state.progress.lang;

    el.langEs.classList.toggle('is-active', state.progress.lang === 'es');
    el.langEn.classList.toggle('is-active', state.progress.lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (typeof t[key] === 'string') {
        node.textContent = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      if (typeof t[key] === 'string') {
        node.setAttribute('placeholder', t[key]);
      }
    });

    if (state.ui.bannerKey) {
      el.statusBanner.textContent = t[state.ui.bannerKey] || '';
    }
  }

  function setLanguage(lang) {
    if (lang !== 'es' && lang !== 'en') return;
    if (state.progress.lang === lang) return;
    state.progress.lang = lang;
    saveProgress();
    applyLanguage();
    renderProgress();
    renderList();
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.checked)) {
        state.progress.checked = new Set(parsed.checked.filter((id) => typeof id === 'string'));
      }
      if (parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)) {
        state.progress.notes = { ...parsed.notes };
      }
      if (Array.isArray(parsed.collapsed)) {
        state.progress.collapsed = new Set(parsed.collapsed.filter((s) => typeof s === 'string'));
      }
      if (parsed.basis === 'base' || parsed.basis === 'game') {
        state.progress.basis = parsed.basis;
      }
      if (parsed.lang === 'es' || parsed.lang === 'en') {
        state.progress.lang = parsed.lang;
      }
    } catch {
      showBannerKey('bannerStorage');
    }
  }

  function saveProgress() {
    const payload = {
      app: 'nightcall-passidex',
      version: 1,
      checked: Array.from(state.progress.checked),
      notes: state.progress.notes,
      collapsed: Array.from(state.progress.collapsed),
      basis: state.progress.basis,
      lang: state.progress.lang
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      showToast(dict().toastSaveError);
    }
  }

  function openConfirm(title, message, onConfirm, okLabel) {
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    el.confirmOk.textContent = okLabel || dict().confirm;
    confirmCallback = onConfirm;
    el.confirmModal.hidden = false;
  }

  function closeConfirm() {
    el.confirmModal.hidden = true;
    confirmCallback = null;
  }

  function getStats() {
    let checkedValid = 0;
    state.validEntryIds.forEach((id) => {
      if (state.progress.checked.has(id)) checkedValid += 1;
    });

    const totalLoaded = state.validEntryIds.size;
    const totalGame = Number(state.catalog.meta.totalEntradas) || totalLoaded || 1;
    const totalBase = Number(state.catalog.meta.totalLogros) || totalGame;
    const totalPassengersGame = Number(state.catalog.meta.totalPasajeros) || state.catalog.pasajeros.length;
    const totalPassengersBase = Number(state.catalog.meta.totalPasajerosLogros) || 75;

    let completePassengers = 0;
    state.catalog.pasajeros.forEach((p) => {
      if (p.entradas.length > 0 && p.entradas.every((e) => state.progress.checked.has(e.id))) {
        completePassengers += 1;
      }
    });

    const denominator = state.progress.basis === 'base' ? totalBase : totalGame;
    const pctDisplay = Math.min(100, (checkedValid / denominator) * 100);

    return {
      checkedValid,
      totalGame,
      totalBase,
      totalPassengersGame,
      totalPassengersBase,
      completePassengers,
      denominator,
      pctDisplay
    };
  }

  function formatPct(value) {
    const rounded = value.toFixed(1);
    return (rounded.endsWith('.0') ? rounded.slice(0, -2) : rounded) + '%';
  }

  function renderProgress() {
    const t = dict();
    const stats = getStats();
    const logros = Array.isArray(state.catalog.meta.logros) && state.catalog.meta.logros.length
      ? state.catalog.meta.logros
      : DEFAULT_LOGROS;

    el.pctValue.textContent = formatPct(stats.pctDisplay);

    if (state.progress.basis === 'base') {
      const extraEntries = stats.checkedValid - stats.totalBase;
      el.entriesCount.textContent = extraEntries > 0
        ? t.entriesBaseExtra(stats.checkedValid, stats.totalBase, extraEntries, stats.totalGame)
        : t.entriesBase(stats.checkedValid, stats.totalBase, stats.totalGame);

      const extraPassengers = stats.completePassengers - stats.totalPassengersBase;
      el.passengersCount.textContent = extraPassengers > 0
        ? t.passengersBaseExtra(stats.completePassengers, stats.totalPassengersBase, extraPassengers, stats.totalPassengersGame)
        : t.passengersBase(stats.completePassengers, stats.totalPassengersBase, stats.totalPassengersGame);
    } else {
      el.entriesCount.textContent = t.entriesGame(stats.checkedValid, stats.totalGame);
      el.passengersCount.textContent = t.passengersGame(stats.completePassengers, stats.totalPassengersGame);
    }

    el.basisBaseTotal.textContent = String(stats.totalBase);
    el.basisGameTotal.textContent = String(stats.totalGame);

    el.basisBase.classList.toggle('is-active', state.progress.basis === 'base');
    el.basisGame.classList.toggle('is-active', state.progress.basis === 'game');

    el.progressFill.style.width = `${stats.pctDisplay}%`;
    el.progressBar.setAttribute('aria-valuenow', stats.pctDisplay.toFixed(1));

    el.milestoneTicks.replaceChildren();
    el.milestones.replaceChildren();

    logros.forEach((logro) => {
      const req = Math.round((stats.totalBase * logro.porcentaje) / 100);
      const pctOnBar = Math.min(100, Math.max(0, (req / stats.denominator) * 100));
      const unlocked = stats.checkedValid >= req;

      const tick = document.createElement('span');
      tick.className = 'milestone-tick' + (unlocked ? ' is-unlocked' : '');
      tick.style.left = `${pctOnBar}%`;
      tick.title = t.tickTitle(logro.nombre, formatPct(pctOnBar), req);
      el.milestoneTicks.appendChild(tick);

      const badge = document.createElement('span');
      badge.className = 'milestone-badge' + (unlocked ? ' is-unlocked' : '');
      const labelPct = state.progress.basis === 'base'
        ? `${logro.porcentaje}%`
        : formatPct(pctOnBar);
      badge.textContent = `${logro.nombre} · ${labelPct}`;
      badge.title = t.badgeTitle(req, logro.porcentaje, stats.totalBase);
      el.milestones.appendChild(badge);
    });
  }

  function passengerMatches(p) {
    const q = normalizeText(state.ui.search);
    const total = p.entradas.length;
    const done = p.entradas.filter((e) => state.progress.checked.has(e.id)).length;
    const isComplete = total > 0 && done === total;
    const hasNote = Boolean((state.progress.notes[p.slug] || '').trim());
    const hasBug = p.entradas.some((e) => Boolean(e.posibleBug));

    if (state.ui.filter === 'pending' && isComplete) return false;
    if (state.ui.filter === 'complete' && !isComplete) return false;
    if (state.ui.filter === 'notes' && !hasNote) return false;
    if (state.ui.filter === 'bug' && !hasBug) return false;

    if (!q) return true;
    if (normalizeText(p.nombre).includes(q)) return true;
    if (normalizeText(p.numero).includes(q)) return true;
    if (normalizeText(state.progress.notes[p.slug] || '').includes(q)) return true;
    return p.entradas.some((e) =>
      normalizeText(e.texto).includes(q) || normalizeText(e.textoEn).includes(q)
    );
  }

  function updateCardStatus(card, p) {
    const t = dict();
    const total = p.entradas.length;
    const done = p.entradas.filter((e) => state.progress.checked.has(e.id)).length;
    const isComplete = total > 0 && done === total;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    card.classList.toggle('is-complete', isComplete);
    const countEl = card.querySelector('.p-count');
    if (countEl) countEl.textContent = `${done} / ${total}`;
    const barEl = card.querySelector('.mini-bar-fill');
    if (barEl) barEl.style.width = `${pct}%`;

    const chip = card.querySelector('.status-chip');
    if (chip) chip.hidden = !isComplete;

    const toggleAllBtn = card.querySelector('.btn-toggle-all');
    if (toggleAllBtn) {
      toggleAllBtn.textContent = isComplete ? t.uncheckAll : t.checkAll;
      toggleAllBtn.hidden = total === 0;
    }
  }

  function buildCard(p) {
    const t = dict();
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.slug = p.slug;

    const isCollapsed = state.progress.collapsed.has(p.slug);
    if (isCollapsed) card.classList.add('is-collapsed');

    const head = document.createElement('div');
    head.className = 'card-head';

    const avatar = document.createElement('div');
    avatar.className = 'avatar';

    const fallback = document.createElement('span');
    fallback.className = 'avatar-fallback';
    fallback.textContent = getInitials(p.nombre);

    if (p.imagen) {
      const img = document.createElement('img');
      img.src = p.imagen;
      img.alt = p.nombre;
      img.loading = 'lazy';
      fallback.hidden = true;
      img.addEventListener('error', () => {
        img.hidden = true;
        fallback.hidden = false;
      });
      avatar.appendChild(img);
    }
    avatar.appendChild(fallback);

    const meta = document.createElement('div');
    meta.className = 'card-meta';

    const titleRow = document.createElement('div');
    titleRow.className = 'card-title-row';

    if (p.numero) {
      const num = document.createElement('span');
      num.className = 'p-num';
      num.textContent = `#${p.numero}`;
      titleRow.appendChild(num);
    }

    const name = document.createElement('h2');
    name.className = 'p-name';
    name.textContent = p.nombre;
    name.title = p.nombre;
    titleRow.appendChild(name);

    const sub = document.createElement('div');
    sub.className = 'card-sub';

    const countSpan = document.createElement('span');
    countSpan.className = 'p-count';
    sub.appendChild(countSpan);

    const completeChip = document.createElement('span');
    completeChip.className = 'status-chip';
    completeChip.textContent = t.completeChip;
    completeChip.hidden = true;
    sub.appendChild(completeChip);

    if (p.entradas.some((e) => Boolean(e.posibleBug))) {
      const bugTag = document.createElement('span');
      bugTag.className = 'tag-bug-mini';
      bugTag.textContent = t.bugTag;
      sub.appendChild(bugTag);
    }

    const miniBar = document.createElement('div');
    miniBar.className = 'mini-bar';
    const miniFill = document.createElement('div');
    miniFill.className = 'mini-bar-fill';
    miniBar.appendChild(miniFill);

    meta.append(titleRow, sub, miniBar);

    const actions = document.createElement('div');
    actions.className = 'card-head-actions';

    const collapseBtn = document.createElement('button');
    collapseBtn.type = 'button';
    collapseBtn.className = 'icon-btn';
    collapseBtn.setAttribute('aria-label', isCollapsed ? t.expandCard(p.nombre) : t.collapseCard(p.nombre));
    collapseBtn.setAttribute('aria-expanded', String(!isCollapsed));
    collapseBtn.textContent = isCollapsed ? '+' : '−';
    collapseBtn.addEventListener('click', () => {
      const curT = dict();
      const nowCollapsed = !state.progress.collapsed.has(p.slug);
      if (nowCollapsed) {
        state.progress.collapsed.add(p.slug);
      } else {
        state.progress.collapsed.delete(p.slug);
      }
      card.classList.toggle('is-collapsed', nowCollapsed);
      collapseBtn.textContent = nowCollapsed ? '+' : '−';
      collapseBtn.setAttribute('aria-expanded', String(!nowCollapsed));
      collapseBtn.setAttribute('aria-label', nowCollapsed ? curT.expandCard(p.nombre) : curT.collapseCard(p.nombre));
      saveProgress();
    });

    actions.appendChild(collapseBtn);
    head.append(avatar, meta, actions);

    const body = document.createElement('div');
    body.className = 'card-body';

    const quickRow = document.createElement('div');
    quickRow.className = 'card-quick-row';

    const quickLabel = document.createElement('span');
    quickLabel.className = 'quick-label';
    quickLabel.textContent = t.entriesHeading;

    const toggleAllBtn = document.createElement('button');
    toggleAllBtn.type = 'button';
    toggleAllBtn.className = 'text-link-btn btn-toggle-all';
    toggleAllBtn.addEventListener('click', () => {
      const allChecked = p.entradas.length > 0 && p.entradas.every((e) => state.progress.checked.has(e.id));
      p.entradas.forEach((e) => {
        if (allChecked) {
          state.progress.checked.delete(e.id);
        } else {
          state.progress.checked.add(e.id);
        }
      });
      card.querySelectorAll('.entry-check').forEach((cb) => {
        cb.checked = !allChecked;
        cb.closest('.entry-item')?.classList.toggle('is-checked', !allChecked);
      });
      updateCardStatus(card, p);
      renderProgress();
      saveProgress();
    });

    quickRow.append(quickLabel, toggleAllBtn);
    body.appendChild(quickRow);

    if (p.entradas.length === 0) {
      const emptyMsg = document.createElement('p');
      emptyMsg.className = 'empty-entries';
      emptyMsg.textContent = t.noEntries;
      body.appendChild(emptyMsg);
    } else {
      const ul = document.createElement('ul');
      ul.className = 'entry-list';

      p.entradas.forEach((entry) => {
        const li = document.createElement('li');
        const label = document.createElement('label');
        label.className = 'entry-item';
        const isChecked = state.progress.checked.has(entry.id);
        if (isChecked) label.classList.add('is-checked');

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'entry-check';
        cb.checked = isChecked;
        cb.addEventListener('change', () => {
          if (cb.checked) {
            state.progress.checked.add(entry.id);
          } else {
            state.progress.checked.delete(entry.id);
          }
          label.classList.toggle('is-checked', cb.checked);
          updateCardStatus(card, p);
          renderProgress();
          saveProgress();
        });

        const textWrap = document.createElement('span');
        textWrap.className = 'entry-text-wrap';

        const textSpan = document.createElement('span');
        textSpan.className = 'entry-text';
        textSpan.textContent = getEntryText(entry);
        textWrap.appendChild(textSpan);

        if (entry.posibleBug) {
          const bug = document.createElement('span');
          bug.className = 'bug-pill';
          bug.textContent = t.possibleBug;
          textWrap.appendChild(bug);
        }

        label.append(cb, textWrap);
        li.appendChild(label);
        ul.appendChild(li);
      });

      body.appendChild(ul);
    }

    const noteBox = document.createElement('div');
    noteBox.className = 'note-box';
    const noteLabel = document.createElement('label');
    noteLabel.className = 'note-label';
    noteLabel.textContent = t.notesLabel;
    const noteId = `note-${p.slug}`;
    noteLabel.setAttribute('for', noteId);

    const textarea = document.createElement('textarea');
    textarea.id = noteId;
    textarea.className = 'note-input';
    textarea.rows = 2;
    textarea.placeholder = t.notesPlaceholder;
    textarea.value = state.progress.notes[p.slug] || '';
    textarea.addEventListener('input', () => {
      const val = textarea.value;
      if (val.trim()) {
        state.progress.notes[p.slug] = val;
      } else {
        delete state.progress.notes[p.slug];
      }
      if (noteTimers.has(p.slug)) window.clearTimeout(noteTimers.get(p.slug));
      noteTimers.set(p.slug, window.setTimeout(() => {
        saveProgress();
        noteTimers.delete(p.slug);
      }, 250));
    });

    noteBox.append(noteLabel, textarea);
    body.appendChild(noteBox);

    card.append(head, body);
    updateCardStatus(card, p);
    return card;
  }

  function renderList() {
    el.passengerList.classList.toggle('is-compact', state.ui.view === 'compact');
    el.viewGrid.classList.toggle('is-active', state.ui.view === 'grid');
    el.viewCompact.classList.toggle('is-active', state.ui.view === 'compact');

    const visible = state.catalog.pasajeros.filter(passengerMatches);
    el.passengerList.replaceChildren();

    visible.forEach((p) => {
      el.passengerList.appendChild(buildCard(p));
    });

    el.emptyState.hidden = visible.length > 0 || state.catalog.pasajeros.length === 0;
  }

  function exportProgress() {
    const t = dict();
    const payload = {
      app: 'nightcall-passidex',
      version: 1,
      exportedAt: new Date().toISOString(),
      checked: Array.from(state.progress.checked),
      notes: state.progress.notes,
      collapsed: Array.from(state.progress.collapsed),
      basis: state.progress.basis,
      lang: state.progress.lang
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `${t.exportFilePrefix}-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t.toastExported);
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const t = dict();
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.checked)) {
          showToast(t.toastInvalidFormat);
          return;
        }
        const checkedCount = parsed.checked.filter((id) => typeof id === 'string').length;
        const notesCount = parsed.notes && typeof parsed.notes === 'object'
          ? Object.keys(parsed.notes).length
          : 0;

        openConfirm(
          t.importTitle,
          t.importMsg(checkedCount, notesCount),
          () => {
            state.progress.checked = new Set(parsed.checked.filter((id) => typeof id === 'string'));
            state.progress.notes = parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)
              ? { ...parsed.notes }
              : {};
            state.progress.collapsed = Array.isArray(parsed.collapsed)
              ? new Set(parsed.collapsed.filter((s) => typeof s === 'string'))
              : new Set();
            if (parsed.basis === 'base' || parsed.basis === 'game') {
              state.progress.basis = parsed.basis;
            }
            if (parsed.lang === 'es' || parsed.lang === 'en') {
              state.progress.lang = parsed.lang;
            }
            saveProgress();
            applyLanguage();
            renderProgress();
            renderList();
            showToast(dict().toastImported);
          },
          t.importOk
        );
      } catch {
        showToast(t.toastReadError);
      } finally {
        el.importFile.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  function bindEvents() {
    el.langEs.addEventListener('click', () => setLanguage('es'));
    el.langEn.addEventListener('click', () => setLanguage('en'));

    el.basisBase.addEventListener('click', () => {
      state.progress.basis = 'base';
      saveProgress();
      renderProgress();
    });

    el.basisGame.addEventListener('click', () => {
      state.progress.basis = 'game';
      saveProgress();
      renderProgress();
    });

    el.searchInput.addEventListener('input', () => {
      state.ui.search = el.searchInput.value;
      renderList();
    });

    document.querySelectorAll('.pill[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.ui.filter = btn.dataset.filter || 'all';
        document.querySelectorAll('.pill[data-filter]').forEach((p) => {
          p.classList.toggle('is-active', p === btn);
        });
        renderList();
      });
    });

    el.btnClearFilters.addEventListener('click', () => {
      state.ui.search = '';
      state.ui.filter = 'all';
      el.searchInput.value = '';
      document.querySelectorAll('.pill[data-filter]').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.filter === 'all');
      });
      renderList();
    });

    el.viewGrid.addEventListener('click', () => {
      state.ui.view = 'grid';
      renderList();
    });

    el.viewCompact.addEventListener('click', () => {
      state.ui.view = 'compact';
      renderList();
    });

    el.btnExpandAll.addEventListener('click', () => {
      state.progress.collapsed.clear();
      saveProgress();
      renderList();
    });

    el.btnCollapseAll.addEventListener('click', () => {
      state.catalog.pasajeros.forEach((p) => state.progress.collapsed.add(p.slug));
      saveProgress();
      renderList();
    });

    el.btnExport.addEventListener('click', exportProgress);
    el.btnImport.addEventListener('click', () => el.importFile.click());
    el.importFile.addEventListener('change', () => handleImportFile(el.importFile.files?.[0]));

    el.btnReset.addEventListener('click', () => {
      const t = dict();
      openConfirm(
        t.resetTitle,
        t.resetMsg,
        () => {
          state.progress.checked.clear();
          state.progress.notes = {};
          state.progress.collapsed.clear();
          saveProgress();
          renderProgress();
          renderList();
          showToast(dict().toastReset);
        },
        t.resetOk
      );
    });

    el.confirmCancel.addEventListener('click', closeConfirm);
    el.confirmOk.addEventListener('click', () => {
      const fn = confirmCallback;
      closeConfirm();
      if (typeof fn === 'function') fn();
    });
    el.confirmModal.addEventListener('click', (e) => {
      if (e.target === el.confirmModal) closeConfirm();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !el.confirmModal.hidden) {
        closeConfirm();
      }
    });
  }

  async function loadCatalog() {
    try {
      const res = await fetch(DATA_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (!data || !Array.isArray(data.pasajeros)) {
        throw new Error('Estructura inválida en pasajeros.json');
      }

      state.catalog = {
        meta: {
          totalEntradas: data.meta?.totalEntradas ?? 428,
          totalLogros: data.meta?.totalLogros ?? 396,
          totalPasajeros: data.meta?.totalPasajeros ?? 89,
          totalPasajerosLogros: data.meta?.totalPasajerosLogros ?? 75,
          logros: Array.isArray(data.meta?.logros) ? data.meta.logros : DEFAULT_LOGROS
        },
        pasajeros: data.pasajeros.map((p) => ({
          slug: String(p.slug || slugify(p.nombre)),
          numero: p.numero ? String(p.numero) : '',
          nombre: String(p.nombre || 'Sin nombre'),
          imagen: p.imagen ? String(p.imagen) : '',
          entradas: Array.isArray(p.entradas)
            ? p.entradas.map((e, i) => ({
                id: String(e.id || `${slugify(p.nombre)}-${String(i + 1).padStart(2, '0')}`),
                texto: String(e.texto || ''),
                textoEn: e.textoEn ? String(e.textoEn) : '',
                posibleBug: Boolean(e.posibleBug)
              }))
            : []
        }))
      };

      state.validEntryIds = new Set();
      state.catalog.pasajeros.forEach((p) => {
        p.entradas.forEach((e) => state.validEntryIds.add(e.id));
      });

      hideBanner();
    } catch {
      showBannerKey('bannerCatalog');
    }
  }

  async function init() {
    loadProgress();
    applyLanguage();
    bindEvents();
    await loadCatalog();
    renderProgress();
    renderList();
  }

  init();
})();