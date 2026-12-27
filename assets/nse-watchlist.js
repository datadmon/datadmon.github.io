/* One public aggregate file. No query, upload or browser storage for the visitor's symbols. */
(() => {
  'use strict';
  const number = n => n.toLocaleString('en-US');
  const money = m => '$' + (m / 1000000).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:6});
  const plans = new Map([['Free',[0,5]], ['Starter',[0,100]], ['Scale',[1,1000]], ['Business',[2,5000]]]);
  const symbol = /^[A-Z0-9][A-Z0-9&_-]{0,24}$/;
  function validated(data, totals) {
    if (data.start !== '2026-01-01' || data.end !== '2026-12-25' || totals.length !== 12) throw Error('Date range mismatch');
    const sums = Array(12).fill(0);
    const series = new Map();
    for (const [ticker, values] of Object.entries(data.series)) {
      if (!symbol.test(ticker) || !Array.isArray(values) || values.length !== 12 ||
          !values.every(n => Number.isSafeInteger(n) && n >= 0)) throw Error('Invalid series');
      values.forEach((n, i) => { sums[i] += n; });
      series.set(ticker, values);
    }
    if (!series.size || !sums.every((n, i) => n === totals[i])) throw Error('Changed count');
    if (!Array.isArray(data.ambiguous) || data.ambiguous.some(t=>!series.has(t))) throw Error('Check symbol resolution');
    return {counts:series, ambiguous:new Set(data.ambiguous)};
  }
  function prepare(text, from, to, plan, rates, series) {
    if (![from,to].every(i => Number.isInteger(i) && i >= 0 && i < 12) || from > to)
      throw Error('Choose an end month that is the same as or later than the start month.');
    if (text.length > 100000) throw Error('Split this list into shorter pieces. No count was prepared.');
    const unique = new Set(), unmatched = [];
    let repeats = 0;
    for (const part of text.split(/[,\t;\n\r\u2028\u2029]+/)) {
      const value = part.trim();
      if (!value) continue;
      const ticker = value.toUpperCase().replace(/^NSE:\s*/, '').replace(/\.NS(?:E)?$/, '').replace(/-EQ$/, '');
      if (!/^[\x20-\x7e]+$/.test(value) || !symbol.test(ticker) || !series.counts.has(ticker)) unmatched.push(value.slice(0, 36));
      else if (unique.has(ticker)) repeats++;
      else unique.add(ticker);
    }
    if (unmatched.length) throw Error('No match in this 2026 sample for ' + unmatched.slice(0,3).join(', ') +
      (unmatched.length > 3 ? ' and ' + number(unmatched.length-3) + ' more' : '') +
      '. Check the exact NSE symbols and dates. No input was prepared.');
    if (!unique.size) return null;
    if (!plans.has(plan) || rates.block !== 1 || !rates.start.every(n => n === 0)) throw Error('Check the live price on Apify.');
    const [tier, cap] = plans.get(plan), unit = rates.unit[tier];
    if (!Number.isSafeInteger(unit) || unit <= 0) throw Error('Missing price. Check Apify.');
    const symbols = Array.from(unique);
    const counts = symbols.map(s => series.counts.get(s).slice(from,to+1).reduce((a,b) => a + b,0));
    const rows = counts.reduce((a,b) => a+b,0), fees = unit * rows;
    if (!Number.isSafeInteger(fees)) throw Error('Check the live price on Apify.');
    const iso = d => d.toISOString().slice(0,10);
    const input = {
      reports:['announcements'], segments:['equities'], symbols,
      fromDate:iso(new Date(Date.UTC(2026, from, 1))),
      toDate:to === 11 ? '2026-12-25' : iso(new Date(Date.UTC(2026, to+1, 0))),
      maxItems:0, estimateOnly:true
    };
    const held = symbols.filter(s => series.ambiguous.has(s));
    return {input:held.length ? null : input, symbols, held, rows, counts, repeats, fees, limit:Math.ceil(fees / 10000)*10000, over:fees > cap*1000000, cap};
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = {validated, prepare, money};
    return;
  }
  const box = document.querySelector('[data-watchlist]');
  if (!box) return;
  const el = id => box.querySelector('#nw-' + id);
  const rates = JSON.parse(document.querySelector('[data-event-cost]').dataset.eventCost);
  const list = el('list'), from = el('from'), to = el('to'), plan = el('plan');
  const status = el('status'), results = el('results'), input = el('json'), feedback = el('message');
  const body = el('breakdown').querySelector('tbody');
  let series, loading, revision = 0;
  function preview(open) {
    input.hidden = !open;
    el('preview').textContent = open ? 'Hide input' : 'Show input';
    el('preview').setAttribute('aria-expanded', String(open));
  }
  async function load() {
    const response = await fetch(box.dataset.counts, {credentials:'omit', referrerPolicy:'no-referrer', redirect:'error', mode:'same-origin'});
    if (!response.ok) throw Error('Could not read counts');
    const bytes = await response.arrayBuffer();
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2,'0')).join('');
    if (hex !== box.dataset.digest) throw Error('Count file changed');
    return validated(JSON.parse(new TextDecoder().decode(bytes)), JSON.parse(box.dataset.totals));
  }
  function breakdown() {
    if (results.hidden || !el('breakdown').open) return;
    const result = prepare(list.value, +from.value, +to.value, plan.value, rates, series);
    const rows = document.createDocumentFragment();
    for (const [i, ticker] of result.symbols.entries()) {
      const row = document.createElement('tr'), name = document.createElement('th');
      name.scope = 'row'; name.textContent = ticker; row.append(name);
      const cell = row.insertCell(); cell.className = 'num'; cell.textContent = number(result.counts[i]);
      rows.append(row);
    }
    body.replaceChildren(rows);
  }
  async function update() {
    const at = ++revision;
    input.value = ''; results.hidden = true; preview(false); feedback.textContent = '';
    body.replaceChildren(); status.classList.remove('nw-error');
    status.textContent = '';
    if (!list.value.trim()) return;
    if (!series) {
      status.textContent = 'Loading public monthly counts…';
      if (!loading) loading = load();
      try { series = await loading; }
      catch {
        if (at === revision) {
          loading = null;
          status.textContent = 'The public counts are unavailable. Edit your list to retry or check a free count on Apify.';
        }
        return;
      }
      if (at !== revision) return;
    }
    try {
      const q = prepare(list.value, +from.value, +to.value, plan.value, rates, series);
      if (!q) { status.textContent = 'Enter at least one symbol.'; return; }
      input.value = q.input ? JSON.stringify(q.input, null, 2) : '';
      el('controls').hidden = !q.input;
      const n = q.counts.length;
      status.textContent = number(q.rows) + (q.rows === 1 ? ' announcement' : ' announcements') + ' for ' +
        number(n) + (n === 1 ? ' symbol' : ' symbols') + ' · ' + money(q.fees) + ' on ' + plan.value +
        (q.repeats ? '. Ignored ' + number(q.repeats) + (q.repeats === 1 ? ' repeat.' : ' repeats.') : '');
      const advice = q.over ? 'This exceeds the full $' + number(q.cap) + ' monthly allowance. Shorten the range or check another plan.' :
        q.rows === 0 ? 'No filings in the selected months of the sample. Check the live count.' :
        'For this sample, allow ' + money(q.limit) + ' for one export. Check your remaining monthly allowance.';
      el('fee').textContent = q.held.length ?
        'Historical count only. ' + q.held.join(', ') + ' can match a different company in the current directory. No input was prepared for this list.' :
        advice + ' Subscription fees are separate. The JSON only requests a free count.';
      results.hidden = false; breakdown();
    } catch (err) {
      input.value = ''; results.hidden = true; status.classList.add('nw-error'); status.textContent = err.message;
    }
  }
  function clear() {
    list.value = ''; from.value = '0'; to.value = '11'; plan.value = 'Free';
    el('breakdown').open = false; update();
  }
  list.addEventListener('input', update);
  for (const field of [from,to,plan]) field.addEventListener('change', update);
  el('example').addEventListener('click', () => { list.value = 'TCS, RELIANCE, INFY'; update(); });
  el('clear').addEventListener('click', () => { clear(); list.focus(); });
  el('preview').addEventListener('click', () => preview(input.hidden));
  el('breakdown').addEventListener('toggle', breakdown);
  el('copy').addEventListener('click', async () => {
    await update();
    if (!input.value || results.hidden) return;
    const at = revision;
    try {
      await navigator.clipboard.writeText(input.value);
      if (at === revision) feedback.textContent = 'Copied. Replace the whole input on Apify and leave estimateOnly on.';
    } catch {
      if (at !== revision) return;
      preview(true); input.focus(); input.select();
      feedback.textContent = 'Copy the selected JSON using your device’s copy command.';
    }
  });
  window.addEventListener('pagehide', clear);
  clear(); box.hidden = false;
})();
