/* Runs in the page only: no network calls, no storage, no tracking. */
const RentChecker = (() => {
  'use strict';
  const SQFT = 10.7639;
  const aed = (n) => 'AED ' + Math.round(n).toLocaleString('en-US');
  const bandOf = (bands, sqm) => { for (let i = 0; i < bands.length - 1; i += 1) if (sqm >= bands[i] && sqm < bands[i + 1]) return i; return null; };
  const round = (n) => Math.round(n / 5) * 5;
  const bandText = (bands, i, unit) => unit === 'sqft'
    ? `${round(bands[i] * SQFT).toLocaleString('en-US')} to ${round(bands[i + 1] * SQFT).toLocaleString('en-US')} sq ft`
    : `${bands[i]} to ${bands[i + 1]} sqm`;
  const pct = (n) => (Math.abs(n) < 0.5 ? '0%' : `${Math.abs(n).toFixed(0)}%`);
  /* Returns what the page shows, so that it can be tested without a browser. */
  function check(data, input) {
    const { bands } = data.meta;
    const area = data.areas[input.area];
    if (!area) return { ok: false, text: 'Choose an area.' };
    const sqm = input.unit === 'sqft' ? input.size / SQFT : input.size;
    if (!(input.size > 0)) return { ok: false, text: 'Enter the size of the flat.' };
    const b = bandOf(bands, sqm);
    if (b === null) return { ok: false, text: `The checker covers flats of ${bands[0]} to ${bands[bands.length - 1]} sqm (${round(bands[0] * SQFT)} to ${round(bands[bands.length - 1] * SQFT).toLocaleString('en-US')} sq ft).` };
    const cell = area.cells[b] || {};
    const size = bandText(bands, b, input.unit);
    if (!cell.new && !cell.renewed) {
      const near = Object.keys(area.cells).map(Number).sort((x, y) => Math.abs(x - b) - Math.abs(y - b)).slice(0, 3).sort((x, y) => x - y);
      return { ok: false, text: `Fewer than ${data.meta.minContracts} contracts for flats of ${size} in ${area.name}. Sizes with enough contracts nearby: ${near.map((i) => bandText(bands, i, input.unit)).join('; ')}.` };
    }
    const main = cell.new || cell.renewed;
    const out = { ok: true, area: area.name, size, cell, main, isNew: !!cell.new, rent: input.rent > 0 ? input.rent : null };
    if (out.rent) { out.diff = out.rent - main.median; out.diffPct = (100 * out.diff) / main.median; }
    return out;
  }
  function verdict(r) {
    if (!r.rent) return '';
    const who = r.isNew ? 'new tenants' : 'renewed contracts';
    if (Math.abs(r.diffPct) < 3) return `Your rent of ${aed(r.rent)} is about the same as the middle value for ${who}.`;
    const place = r.rent > r.main.high ? 'higher than three out of four of these contracts' : r.rent < r.main.low ? 'lower than three out of four of these contracts' : 'inside the middle half of these contracts';
    return `Your rent of ${aed(r.rent)} is ${aed(Math.abs(r.diff))} (${pct(r.diffPct)}) ${r.diff > 0 ? 'above' : 'below'} the middle value for ${who}, and ${place}.`;
  }
  function bar(r) {
    const values = [r.main.low, r.main.high, r.main.median, r.cell.renewed && r.cell.renewed.median, r.rent].filter(Boolean);
    const lo = Math.min(...values) * 0.9; const hi = Math.max(...values) * 1.1;
    const x = (v) => (100 * (v - lo)) / (hi - lo);
    const mark = (cls, v, text) => `<div class="rc-mark ${cls} ${x(v) > 78 ? 'end' : x(v) < 22 ? 'begin' : ''}" style="left:${x(v).toFixed(1)}%"><span>${text}</span></div>`;
    return `<div class="rc-bar" role="img" aria-label="Middle half of contracts from ${aed(r.main.low)} to ${aed(r.main.high)}"><div class="rc-track"></div>`
      + `<div class="rc-range" style="left:${x(r.main.low).toFixed(1)}%;width:${(x(r.main.high) - x(r.main.low)).toFixed(1)}%"></div>`
      + (r.isNew && !(r.rent && Math.abs(x(r.rent) - x(r.main.median)) < 18) ? mark('new', r.main.median, `New ${aed(r.main.median)}`) : r.isNew ? mark('new', r.main.median, '') : '')
      + (r.cell.renewed ? mark('renewed', r.cell.renewed.median, `Renewed ${aed(r.cell.renewed.median)}`) : '')
      + (r.rent ? mark('you', r.rent, `You ${aed(r.rent)}`) : '') + '</div>';
  }
  function html(r, meta) {
    if (!r.ok) return `<p>${r.text}</p>`;
    const n = r.cell.new; const o = r.cell.renewed;
    let h = `<h2>${r.area}, ${r.size}</h2><p>${r.isNew ? 'New tenants signed for a middle value of' : 'Renewed contracts had a middle value of'}</p><p class="rc-big">${aed(r.main.median)} a year</p>`
      + `<p>Half of these ${r.main.n.toLocaleString('en-US')} contracts were between ${aed(r.main.low)} and ${aed(r.main.high)}.</p>`;
    if (r.rent) h += `<p class="rc-verdict">${verdict(r)}</p>`;
    h += bar(r);
    if (n && o) h += `<p>Tenants who <strong>renewed</strong> a flat of this size here: ${aed(o.median)} (${o.n.toLocaleString('en-US')} contracts).</p>`;
    const { start: was, end: is } = r.cell;
    if (was && is) {
      const c = 100 * (is / was - 1);
      h += `<p>New leases of this size here: ${aed(was)} in January and February 2026, ${aed(is)} in November and December 2026${Math.abs(c) < 0.5 ? ' (no change)' : ` (${c > 0 ? 'up' : 'down'} ${pct(c)})`}.</p>`;
    }
    return h + `<p class="meta">Contracts registered in Ejari from 1 October to ${meta.lastText}. Building, floor, view, furniture and condition are not in the comparison.</p>`;
  }
  function start() {
    const data = JSON.parse(document.getElementById('rc-data').textContent);
    const form = document.getElementById('rc-form'); const out = document.getElementById('rc-out');
    form.querySelector('fieldset').disabled = false;
    const read = (text) => { const q = new URLSearchParams(text); for (const k of ['area', 'size', 'unit', 'rent']) if (q.get(k) && form.elements[k]) form.elements[k].value = q.get(k); return q.has('area'); };
    read(location.hash.startsWith('#area=') ? location.hash.slice(1) : location.search); /* #area=... from the table below, or the form on the home page (?area=...) */
    const update = () => {
      const f = form.elements; const input = { area: f.area.value, size: Number(f.size.value), unit: f.unit.value, rent: Number(f.rent.value) };
      out.innerHTML = html(check(data, input), data.meta);
      const district = document.getElementById('rc-district');
      if (district) {
        const covered = data.districtLinks?.includes(input.area);
        district.href = '/data/dubai-2026/' + (covered ? '#area=' + encodeURIComponent(input.area) : '#downloads');
        district.textContent = covered ? 'Check district coverage and download free 2026 CSVs' : 'Browse the available districts in five free CSVs';
      }
    };
    form.addEventListener('input', update); form.addEventListener('submit', (e) => { e.preventDefault(); update(); }); update();
    window.addEventListener('hashchange', () => { if (location.hash.startsWith('#area=') && read(location.hash.slice(1))) { update(); form.scrollIntoView({ block: 'center' }); } });
    const table = document.querySelector('.rc-areas'); const all = table && table.querySelector('.rc-all');
    if (all) { table.classList.add('short'); all.hidden = false; all.addEventListener('click', () => { table.classList.remove('short'); all.remove(); }); }
  }
  return { check, verdict, html, bandText, start };
})();
if (typeof module !== 'undefined') module.exports = RentChecker; else RentChecker.start();
