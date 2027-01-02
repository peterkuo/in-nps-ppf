'use strict';

const el = id => document.getElementById(id);
const storageKey = STORAGE_KEYS.language;
const stateKeyV1 = STORAGE_KEYS.stateV1;
const stateKeyV2 = STORAGE_KEYS.stateV2;
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 2,
  regime: 'new',
  slabPct: 30,
  ownContrib: 150000,
  empPct: 14,
  basicDa: 1200000,
  years: 15,
  npsRate: 10.0,
  annuityRate: 6.0,
  used80C: 0,
  includeCess: true,
  inspectYear: 15
});

let preserveExternalV2 = false;
let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function isValidPersistedV2(parsed) {
  return Boolean(
    parsed && typeof parsed === 'object' && !Array.isArray(parsed) &&
    parsed.schemaVersion === 2 &&
    (parsed.regime === 'new' || parsed.regime === 'old') &&
    Number.isFinite(Number(parsed.ownContrib)) &&
    Number(parsed.ownContrib) >= 5000 && Number(parsed.ownContrib) <= 500000
  );
}

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const rawV2 = localStorage.getItem(stateKeyV2);
    if (rawV2 !== null) {
      let parsedV2;
      try {
        parsedV2 = JSON.parse(rawV2);
      } catch {
        // Preserve corrupt v2 record untouched instead of overwriting from v1.
        preserveExternalV2 = true;
        return normalizeConfig(DEFAULT_STATE);
      }
      if (parsedV2 && typeof parsedV2.schemaVersion === 'number' && parsedV2.schemaVersion > 2) {
        preserveExternalV2 = true;
        return normalizeConfig(DEFAULT_STATE);
      }
      if (isValidPersistedV2(parsedV2)) {
        return normalizeConfig(parsedV2);
      }
      preserveExternalV2 = true;
      return normalizeConfig(DEFAULT_STATE);
    }

    const rawV1 = localStorage.getItem(stateKeyV1);
    if (!rawV1) return normalizeConfig(DEFAULT_STATE);
    const parsedV1 = JSON.parse(rawV1);
    if (!parsedV1 || typeof parsedV1 !== 'object' || Array.isArray(parsedV1)) {
      return normalizeConfig(DEFAULT_STATE);
    }
    const migrated = normalizeConfig(parsedV1);
    const serialized = JSON.stringify({ ...migrated, schemaVersion: 2 });
    if (localStorage.getItem(stateKeyV2) === null) {
      localStorage.setItem(stateKeyV2, serialized);
    }
    return migrated;
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    if (preserveExternalV2) return;
    localStorage.setItem(stateKeyV2, JSON.stringify({ ...state, schemaVersion: 2 }));
    // Maintain lossless v1 mirror for safe rollback to pre-calculator-kit releases.
    localStorage.setItem(stateKeyV1, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private browsing restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

function formatCompactINR(amount) {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '−' : '';
  if (abs >= 10000000) return sign + '₹' + (abs / 10000000).toFixed(2) + ' Cr';
  if (abs >= 100000) return sign + '₹' + (abs / 100000).toFixed(2) + ' L';
  return sign + '₹' + Math.round(abs).toLocaleString('en-IN');
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'in-nps-ppf', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result) {
  const svg = el('growthSvg');
  if (!svg) return;
  const W = 640;
  const H = 240;
  const pad = { top: 20, right: 20, bottom: 28, left: 62 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const { series, config } = result;
  const maxVal = Math.max(
    100000,
    ...series.map(p => Math.max(p.ppfCorpus, p.npsCorpus))
  ) * 1.08;

  const xOf = yr => pad.left + (yr / config.years) * plotW;
  const yOf = val => pad.top + (1 - Math.min(maxVal, Math.max(0, val)) / maxVal) * plotH;

  const nodes = [];

  // Horizontal gridlines (4 ticks)
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal * i) / 4;
    const y = yOf(val);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
    }, i === 0 ? '₹0' : formatCompactINR(val)));
  }

  // X-axis year ticks
  const stepYr = config.years <= 15 ? 3 : 5;
  for (let yr = 0; yr <= config.years; yr += stepYr) {
    nodes.push(svgEl('text', {
      x: xOf(yr), y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, 'Y' + yr));
  }

  const ppfPoints = [`${xOf(0).toFixed(1)},${yOf(0).toFixed(1)}`];
  const npsPoints = [`${xOf(0).toFixed(1)},${yOf(0).toFixed(1)}`];
  const nps60Points = [`${xOf(0).toFixed(1)},${yOf(0).toFixed(1)}`];

  for (const pt of series) {
    const x = xOf(pt.year).toFixed(1);
    ppfPoints.push(`${x},${yOf(pt.ppfCorpus).toFixed(1)}`);
    npsPoints.push(`${x},${yOf(pt.npsCorpus).toFixed(1)}`);
    nps60Points.push(`${x},${yOf(pt.npsLumpSum60).toFixed(1)}`);
  }

  // NPS 60% tax-free dashed curve
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#a66314', 'stroke-width': 1.6,
    'stroke-dasharray': '5 4', 'stroke-opacity': 0.75,
    'stroke-linejoin': 'round', points: nps60Points.join(' ')
  }));

  // NPS total corpus curve
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#a66314', 'stroke-width': 2.6,
    'stroke-linejoin': 'round', points: npsPoints.join(' ')
  }));

  // PPF EEE curve
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#2f5746', 'stroke-width': 2.6,
    'stroke-linejoin': 'round', points: ppfPoints.join(' ')
  }));

  // Inspected year marker
  const insp = result.inspectedPoint;
  const ix = xOf(insp.year);
  nodes.push(svgEl('line', {
    x1: ix, y1: pad.top, x2: ix, y2: H - pad.bottom,
    stroke: '#252f28', 'stroke-width': 1, 'stroke-opacity': 0.35
  }));
  nodes.push(svgEl('circle', {
    cx: ix, cy: yOf(insp.npsCorpus), r: 5.5,
    fill: '#fffef9', stroke: '#a66314', 'stroke-width': 2.5
  }));
  nodes.push(svgEl('circle', {
    cx: ix, cy: yOf(insp.ppfCorpus), r: 5.5,
    fill: '#fffef9', stroke: '#2f5746', 'stroke-width': 2.5
  }));

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = computeComparison(state);
  state = res.config;

  // R130/R196 non-blocking law reviewDue banner (uses LAW_META.reviewDue in Asia/Kolkata)
  const reviewBanner = el('reviewNotice');
  if (reviewBanner) {
    const review = res.reviewNotice || checkReviewStatus();
    if (review && review.due) {
      reviewBanner.textContent = t.reviewDueNotice.replace('{date}', LAW_META.effectiveTo || LAW_META.reviewDue);
      reviewBanner.hidden = false;
    } else {
      reviewBanner.hidden = true;
      reviewBanner.textContent = '';
    }
  }

  // Winner pill
  const pill = el('winnerPill');
  pill.dataset.winner = res.winner;
  if (res.winner === 'nps') {
    pill.textContent = t.winnerNps.replace('{diff}', formatCompactINR(res.corpusDiff));
  } else if (res.winner === 'ppf') {
    pill.textContent = t.winnerPpf.replace('{diff}', formatCompactINR(-res.corpusDiff));
  } else {
    pill.textContent = t.winnerTie;
  }

  // Hero cards
  const fin = res.finalPoint;
  el('ppfMaturity').textContent = formatINR(fin.ppfCorpus);
  el('ppfSub').textContent = t.ppfSub.replace('{lakhs}', formatCompactINR(fin.ppfCorpus));
  el('ppfTaxYear').textContent = t.ppfTaxSaved.replace('{amt}', formatINR(res.ppfAnnualTaxSaved));

  el('npsCardTitle').textContent = t.npsCardTitle.replace('{rate}', state.npsRate.toFixed(1));
  el('npsMaturity').textContent = formatINR(fin.npsCorpus);
  el('npsSub').textContent = t.npsSub.replace('{lump}', formatCompactINR(fin.npsLumpSum60));
  el('npsTaxYear').textContent = t.npsTaxSaved.replace('{amt}', formatINR(res.npsAnnualTaxSaved));

  el('npsBreakdownLine').textContent = t.npsBreakdownLine
    .replace('{lump}', formatCompactINR(fin.npsLumpSum60))
    .replace('{annuity}', formatCompactINR(fin.npsAnnuity40))
    .replace('{pension}', formatINR(fin.npsMonthlyPension));
  el('taxEdgeLine').textContent = t.taxEdgeLine
    .replace('{years}', String(state.years))
    .replace('{ppfTax}', formatCompactINR(fin.ppfTaxSavedCum))
    .replace('{npsTax}', formatCompactINR(fin.npsTaxSavedCum));

  // Toggle buttons pressed states
  for (const btn of document.querySelectorAll('[data-regime]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.regime === state.regime));
  }
  for (const btn of document.querySelectorAll('[data-slab]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.slab) === state.slabPct));
  }
  for (const btn of document.querySelectorAll('[data-emp]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.emp) === state.empPct));
  }
  for (const btn of document.querySelectorAll('[data-years]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.years) === state.years));
  }
  for (const btn of document.querySelectorAll('[data-used80c]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.used80c) === state.used80C));
  }
  for (const btn of document.querySelectorAll('[data-annuity]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.annuity) === state.annuityRate));
  }
  for (const btn of document.querySelectorAll('[data-cess]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.cess === '1') === state.includeCess));
  }

  // Numeric inputs sync
  if (document.activeElement !== el('ownContrib')) el('ownContrib').value = String(state.ownContrib);
  syncAmountRange(el('ownRange'), document.getElementById('ownContrib'), state.ownContrib);
  if (res.ppfExcessIgnored > 0) {
    el('ppfCapNote').textContent = t.ppfCapNote
      .replace('{ppf}', formatINR(res.ppfAnnualDeposit))
      .replace('{excess}', formatINR(res.ppfExcessIgnored));
  } else {
    el('ppfCapNote').textContent = t.ppfWithinCap;
  }

  if (document.activeElement !== el('basicDa')) el('basicDa').value = String(state.basicDa);
  el('empContribNote').textContent = t.empContribNote
    .replace('{amt}', formatINR(res.npsEmpDeposit))
    .replace('{pct}', String(state.empPct))
    .replace('{ded}', formatINR(res.npsEmp80CCD2));

  if (document.activeElement !== el('npsRate')) el('npsRate').value = state.npsRate.toFixed(1);

  // Inspector & breakdown
  const inspInput = el('inspectYear');
  inspInput.max = String(state.years);
  inspInput.value = String(state.inspectYear);
  el('inspectYearVal').textContent = t.inspectYearVal.replace('{y}', String(state.inspectYear));

  const insp = res.inspectedPoint;
  el('bdPpf').textContent = formatCompactINR(insp.ppfCorpus);
  el('bdNps60').textContent = formatCompactINR(insp.npsLumpSum60);
  el('bdNps40').textContent = formatCompactINR(insp.npsAnnuity40);
  el('bdTaxDiff').textContent = formatCompactINR(insp.ppfTaxSavedCum) + ' / ' + formatCompactINR(insp.npsTaxSavedCum);

  renderChart(res);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

for (const btn of document.querySelectorAll('[data-regime]')) {
  btn.onclick = () => updateState({ regime: btn.dataset.regime });
}
for (const btn of document.querySelectorAll('[data-slab]')) {
  btn.onclick = () => updateState({ slabPct: Number(btn.dataset.slab) });
}
for (const btn of document.querySelectorAll('[data-emp]')) {
  btn.onclick = () => updateState({ empPct: Number(btn.dataset.emp) });
}
for (const btn of document.querySelectorAll('[data-years]')) {
  btn.onclick = () => {
    const nextY = Number(btn.dataset.years);
    updateState({ years: nextY, inspectYear: nextY });
  };
}
for (const btn of document.querySelectorAll('[data-used80c]')) {
  btn.onclick = () => updateState({ used80C: Number(btn.dataset.used80c) });
}
for (const btn of document.querySelectorAll('[data-annuity]')) {
  btn.onclick = () => updateState({ annuityRate: Number(btn.dataset.annuity) });
}
for (const btn of document.querySelectorAll('[data-cess]')) {
  btn.onclick = () => updateState({ includeCess: btn.dataset.cess === '1' });
}

el('ownDown').onclick = () => updateState({ ownContrib: state.ownContrib - 10000 });
el('ownUp').onclick = () => updateState({ ownContrib: state.ownContrib + 10000 });
el('ownContrib').oninput = () => {
  const v = Number(el('ownContrib').value);
  if (Number.isFinite(v) && v >= 5000) updateState({ ownContrib: v });
};
el('ownContrib').onblur = () => { el('ownContrib').value = String(state.ownContrib); };
el('ownRange').oninput = () => updateState({ ownContrib: Number(el('ownRange').value) });

el('basicDown').onclick = () => updateState({ basicDa: state.basicDa - 100000 });
el('basicUp').onclick = () => updateState({ basicDa: state.basicDa + 100000 });
el('basicDa').oninput = () => {
  const v = Number(el('basicDa').value);
  if (Number.isFinite(v) && v >= 200000) updateState({ basicDa: v });
};
el('basicDa').onblur = () => { el('basicDa').value = String(state.basicDa); };

el('npsRateDown').onclick = () => updateState({ npsRate: state.npsRate - 0.5 });
el('npsRateUp').onclick = () => updateState({ npsRate: state.npsRate + 0.5 });
el('npsRate').oninput = () => {
  const v = Number(el('npsRate').value);
  if (Number.isFinite(v) && v >= 6) updateState({ npsRate: v });
};
el('npsRate').onblur = () => { el('npsRate').value = state.npsRate.toFixed(1); };

el('inspectYear').oninput = () => updateState({ inspectYear: Number(el('inspectYear').value) });

function scrubSvg(clientX) {
  const svg = el('growthSvg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((clientX - rect.left) / rect.width) * 640;
  const frac = Math.max(0, Math.min(1, (svgX - 62) / (640 - 62 - 20)));
  const yr = Math.max(1, Math.min(state.years, Math.round(frac * state.years)));
  updateState({ inspectYear: yr });
}
el('growthSvg').addEventListener('pointerdown', e => scrubSvg(e.clientX));

el('share').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = computeComparison(state);
  const fin = res.finalPoint;
  const regimeLabel = state.regime === 'new' ? t.regimeNew : t.regimeOld;
  const summary = t.summaryTemplate
    .replace('{regime}', regimeLabel)
    .replace('{slab}', String(state.slabPct))
    .replace('{years}', String(state.years))
    .replace('{own}', formatINR(state.ownContrib))
    .replace('{emp}', formatINR(res.npsEmpDeposit))
    .replace('{ppf}', formatCompactINR(fin.ppfCorpus))
    .replace('{ppfTax}', formatINR(res.ppfAnnualTaxSaved))
    .replace('{npsRate}', state.npsRate.toFixed(1))
    .replace('{nps}', formatCompactINR(fin.npsCorpus))
    .replace('{lump}', formatCompactINR(fin.npsLumpSum60))
    .replace('{pension}', formatINR(fin.npsMonthlyPension))
    .replace('{npsTax}', formatINR(res.npsAnnualTaxSaved));
  const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
  const payload = url ? `${summary}\n${url}` : summary;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(url ? { title: t.appTitle, text: summary, url } : { title: t.appTitle, text: summary });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(payload);
      showToast(t.shareCopied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = payload;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.shareCopied : t.shareFailed);
  } catch {
    showToast(t.shareFailed);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

// Use the existing input domain. Anchor the native step grid at the accepted
// amount so a keyboard step and its reverse preserve any fractional offset.
function syncAmountRange(range, input, value) {
  const low = Number(input.min);
  const high = Number(input.max);
  const step = Number(range.step);
  const valid = Number.isFinite(value) && value >= low && value <= high;
  range.disabled = !valid;
  if (!valid) return;
  const below = Math.floor((value - low) / step + 1e-8);
  const above = Math.floor((high - value) / step + 1e-8);
  range.min = String(Number((value - below * step).toFixed(8)));
  range.max = String(Number((value + above * step).toFixed(8)));
  range.value = String(value);
}

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof document.getElementById !== 'function') return;
  function getFields() {
    var form = (document.querySelector && (document.querySelector('main form') || document.querySelector('form') || document.querySelector('main'))) || document.body;
    if (!form || typeof form.querySelectorAll !== 'function') return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    if (typeof location === 'undefined') return;
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = typeof v.closest === 'function' ? v.closest('.kpi, .kpi-card, .metric, div') : null;
      var lblEl = card && typeof card.querySelector === 'function' ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1 && typeof document.querySelectorAll === 'function') {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol || '');
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = (document.documentElement && document.documentElement.lang) || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn || typeof btn.addEventListener !== 'function') return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      try {
        btn.disabled = !!copyBtn.disabled;
        new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
          .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
      } catch (_) {}
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      if (typeof area.focus === 'function') area.focus();
      if (typeof area.select === 'function') area.select();
    }
  }
  try {
    if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
      document.addEventListener('DOMContentLoaded', initShareResult);
    } else {
      initShareResult();
    }
  } catch (_) {}
})();
