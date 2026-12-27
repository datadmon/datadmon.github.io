// The list never leaves the page. The clipboard is used only on an explicit copy.
(() => {
  'use strict';
  const cin = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;
  const embedded = /[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}/;
  const label = n => n.toLocaleString('en-US');
  const money = v => '$' + (v / 1000000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 });
  const plans = { Free: [0, 5], Starter: [0, 100], Scale: [1, 1000], Business: [2, 5000] };

  function lineError(kind, value, id) {
    if (/^(?:cin|cins|company name|company names|registered name|registered names|corporate identification number)$/i.test(value)) return 'Remove the column heading.';
    if (/^[A-Z]{3}-\d{4}$/i.test(value)) return 'LLP numbers are outside this register.';
    if (kind === 'cins') return cin.test(id) ? '' : 'Enter one 21-character CIN per line, or choose Registered names.';
    if (embedded.test(id)) return 'Use the CINs list for identification numbers.';
    if (/\bllp\b[ .)]*$/i.test(value)) return 'This lookup covers companies with CINs. LLPs are outside this register.';
    if (/^(?:\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]|[A-Z]{5}\d{4}[A-Z]|F\d{5})$/.test(id)) return 'Enter a registered name or choose CINs. Other identifiers cannot be resolved here.';
    const term = value.replace(/[^\p{L}\p{N}&.'() -]+/gu, ' ').replace(/\s+/g,' ').trim();
    if (term.length < 3) return 'The register needs at least three searchable characters.';
    if (term.length > 80) return 'The search reads only the first 80 characters. Use a CIN or a shorter registered name.';
    if (/\b(?:https?|ftp):\/\/|[<>\t\u0000-\u001f\u007f]|^[{["=]|[;|]/i.test(value) || !/[\p{L}\p{N}]/u.test(value)) return 'Enter one registered company name per line, without links, markup or extra columns.';
    return '';
  }

  function prepare(raw, kind) {
    if (!['cins', 'companyNames'].includes(kind)) throw new Error('Unknown list type');
    const entries = [], seen = new Set();
    let repeats = 0, rejected = 0, error = null;
    const rows = raw.split(/\r\n?|\n|\u2028|\u2029/);
    for (let i = 0; i < rows.length; i++) {
      const value = rows[i].trim();
      if (!value) continue;
      const id = value.toUpperCase().replace(/\s+/g, '');
      const issue = lineError(kind, value, id);
      if (issue) {
        rejected++;
        if (!error) error = { line: i+1, issue };
        continue;
      }
      const clean = kind === 'cins' ? id : value.replace(/\s+/g, ' ');
      const key = clean.toUpperCase();
      if (seen.has(key)) { repeats++; continue; }
      seen.add(key);
      entries.push(clean);
    }
    if (error) return { error, rejected };
    if (!entries.length) return { count: 0 };
    const input = { cins: [], companyNames: [], matchesPerName: 1, maxItems: entries.length };
    input[kind] = entries;
    return { count: entries.length, repeats, input };
  }

  function cost(rates, count, name) {
    if (!Object.hasOwn(plans, name) || !Number.isSafeInteger(count) || count <= 0 || rates.block !== 1) throw new Error('Invalid order');
    const [tier, limit] = plans[name];
    const unit = rates.unit[tier], start = rates.start[tier];
    const results = unit * count, total = results + start;
    if (![unit, start, results, total].every(v => Number.isSafeInteger(v) && v > 0)) throw new Error('Check prices');
    return { results, start, total, over: total > limit * 1000000 };
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { prepare, cost, money };
    return;
  }
  const box = document.querySelector('[data-company-check]');
  const feeBox = document.querySelector('[data-event-cost]');
  if (!box || !feeBox) return;
  const rates = JSON.parse(feeBox.dataset.eventCost);
  cost(rates, 1, 'Free');
  const get = key => box.querySelector('#company-' + key);
  const kind = get('kind'), plan = get('plan'), entries = get('entries'), code = get('code');
  const copy = get('copy'), view = get('view'), feedback = get('feedback');
  let revision = 0, previousQuote;
  // Keep the adjacent price estimate consistent while a valid list is being prepared.
  // Preserve a visitor's independent calculator values when clearing the list.
  function reflectList(count) {
    const rows = feeBox.querySelector('input'), tier = feeBox.querySelector('select');
    if (!rows || !tier) return;
    if (count) {
      if (!previousQuote) previousQuote = [rows.value, tier.value];
      rows.value = String(count);
      tier.value = plan.value;
    } else if (previousQuote) {
      [rows.value, tier.value] = previousQuote;
      previousQuote = null;
    } else return;
    rows.dispatchEvent(new Event('input'));
  }
  function preview(show) {
    code.hidden = !show;
    view.setAttribute('aria-expanded', String(show));
    view.textContent = show ? 'Hide input' : 'Show input';
  }
  function update() {
    revision++;
    const names = kind.value === 'companyNames';
    const result = prepare(entries.value, kind.value);
    const count = result.count || 0;
    const warn = get('error');
    const invalid = Boolean(result.error);
    code.value = '';
    feedback.textContent = '';
    get('summary').hidden = !count;
    copy.disabled = view.disabled = !count;
    entries.setAttribute('aria-invalid', String(invalid));
    warn.hidden = !invalid;
    warn.textContent = invalid ? 'Line ' + label(result.error.line) + '. ' + result.error.issue +
      (result.rejected > 1 ? ' Check ' + label(result.rejected) + ' lines in total.' : '') : '';
    get('prompt').textContent = names ? 'One registered name per line' : 'One CIN per line';
    entries.placeholder = names ? 'Tata Consultancy Services Limited' : 'L17110MH1973PLC019786';
    get('hint').textContent = names ? 'One best match per name. Check partial matches against the registered name.' :
      'Use 21-character company numbers. A valid format cannot confirm a match in the register.';
    if (names && entries.value.includes(',')) get('hint').textContent +=
      ' Commas stay on the same line. The search treats them as spaces, so use a CIN for an exact lookup.';
    reflectList(count);
    if (!count) { preview(false); return; }
    const pricing = cost(rates, count, plan.value);
    get('count').textContent = label(count) + (names ? (count === 1 ? ' name' : ' names') : (count === 1 ? ' CIN' : ' CINs'));
    get('repeats').textContent = result.repeats ? label(result.repeats) + (result.repeats === 1 ? ' duplicate removed' : ' duplicates removed') : '';
    get('amount').textContent = 'Up to ' + money(pricing.total) + ' with one start unit. ' +
      money(pricing.results) + ' for matches and ' + money(pricing.start) + ' to start at up to 1 GB.';
    get('limit').textContent = pricing.over ? 'Above this plan’s monthly ceiling. Check your plan and available credit before placing an order.' :
      'Unmatched entries have no result fee. Check your remaining allowance before starting.';
    code.value = JSON.stringify(result.input, null, 2);
  }
  function clear() {
    entries.value = '';
    update();
  }
  feeBox.addEventListener('change', event => {
    if (event.target.tagName === 'SELECT' && event.target.value) {
      plan.value = event.target.value;
      if (entries.value) update();
    }
  });
  kind.addEventListener('change', update);
  plan.addEventListener('change', update);
  entries.addEventListener('input', update);
  get('clear').addEventListener('click', () => { clear(); entries.focus(); });
  view.addEventListener('click', () => { if (code.value) preview(code.hidden); });
  copy.addEventListener('click', async () => {
    update();
    if (!code.value) return;
    const at = revision;
    try {
      await navigator.clipboard.writeText(code.value);
      if (at === revision) feedback.textContent = 'Copied. Replace the whole JSON input in Apify and review it before starting.';
    } catch {
      if (at !== revision) return;
      preview(true);
      code.focus();
      code.select();
      feedback.textContent = 'Copy the selected JSON using your device’s copy command.';
    }
  });
  window.addEventListener('pagehide', clear);
  clear();
  box.hidden = false;
})();
