// The list stays in this page. Handle only text the visitor pastes or explicitly copies.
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

  // Slice only after validating and removing duplicates across the entire list.
  function partOf(input, size, index) {
    const kind = input.cins.length ? 'cins' : 'companyNames';
    const entries = input[kind], count = entries.length;
    if (!count || input.maxItems !== count || (input.cins.length && input.companyNames.length) ||
        !Number.isSafeInteger(size) || size < 0) throw new Error('Invalid list');
    const step = size || count, parts = Math.ceil(count / step);
    if (!Number.isSafeInteger(index) || index < 0 || index >= parts) throw new Error('Invalid part');
    const start = step * index, stop = Math.min(start + step, count);
    const selection = { ...input, [kind]: entries.slice(start, stop), maxItems: stop - start };
    return { parts, first: start + 1, last: stop, input: selection };
  }

  function cost(rates, count, name, runs = 1) {
    if (!Number.isSafeInteger(runs) || runs < 1 || runs > count) throw new Error('Invalid run count');
    if (!Object.hasOwn(plans, name) || !Number.isSafeInteger(count) || count <= 0 || rates.block !== 1) throw new Error('Invalid order');
    const [tier, limit] = plans[name];
    const unit = rates.unit[tier], start = rates.start[tier] * runs;
    const results = unit * count, total = results + start;
    if (![unit, start, results, total].every(v => Number.isSafeInteger(v) && v > 0)) throw new Error('Check prices');
    return { results, start, total, over: total > limit * 1000000 };
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { prepare, partOf, cost, money };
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
  const size = get('size'), range = get('range'), prev = get('prev'), next = get('next');
  let revision = 0, previousQuote, index = 0;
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
    const split = get('split'), parts = get('parts');
    split.hidden = count <= 100;
    if (!count) {
      index = 0;
      parts.hidden = true;
      for (const key of ['count', 'repeats', 'amount', 'limit', 'timing']) get(key).textContent = '';
      copy.textContent = 'Copy input JSON';
      range.replaceChildren();
      get('part-price').textContent = '';
      reflectList(0);
      preview(false);
      return;
    }
    // Keep the selector usable after a correction to a pasted list.
    for (const option of size.options) option.disabled = Number(option.value) >= count;
    if (Number(size.value) >= count) size.value = '0';
    const part = partOf(result.input, Number(size.value), index);
    const many = part.parts > 1;
    const pricing = cost(rates, count, plan.value, part.parts);
    const selected = cost(rates, part.input.maxItems, plan.value);
    reflectList(part.input.maxItems);
    get('count').textContent = label(count) + (names ? (count === 1 ? ' name' : ' names') : (count === 1 ? ' CIN' : ' CINs'));
    get('repeats').textContent = result.repeats ? label(result.repeats) + (result.repeats === 1 ? ' duplicate removed' : ' duplicates removed') : '';
    get('amount').textContent = 'Up to ' + money(pricing.total) +
      (many ? ' across ' + label(part.parts) + ' runs. ' : ' with one start unit. ') +
      money(pricing.results) + ' for matches and ' + money(pricing.start) + ' for ' +
      (many ? 'all starts' : 'one start') + ' at up to 1 GB.' +
      (many ? ' Splitting adds ' + money(pricing.start - selected.start) + ' in start fees.' : '');
    get('limit').textContent = pricing.over ? 'Above this plan’s monthly ceiling. Check your plan and available credit before placing an order.' :
      'Unmatched entries have no result fee. Check your remaining allowance before starting.';
    get('timing').textContent = 'The default timeout is one hour. ' +
      (names ? 'Name searches can be slow. Try 100 per run. Different names can match the same company in separate runs.' :
        'A previous test took 8 minutes for 204 companies. Times vary.' +
        (count > 500 ? ' Try 500 CINs per run.' : '')) +
      ' Check the first run before continuing. Each run has its own start fee.';
    parts.hidden = !many;
    prev.disabled = !index;
    next.disabled = index + 1 >= part.parts;
    const position = 'Part ' + label(index + 1);
    if (range.options.length !== (many ? part.parts : 0)) {
      range.replaceChildren();
      if (many) {
        const choices = document.createDocumentFragment();
        for (let i = 0; i < part.parts; i++) {
          choices.append(new Option('Part ' + label(i + 1) + ' of ' + label(part.parts), String(i)));
        }
        range.append(choices);
      }
    }
    if (many) range.value = String(index);
    get('part-price').textContent = many ? (part.first === part.last ? 'Entry ' + label(part.first) :
      'Entries ' + label(part.first) + '–' + label(part.last)) + ' after duplicates are removed. Up to ' +
      money(selected.total) + ' for this part, including its start fee.' : '';
    copy.textContent = many ? 'Copy part ' + label(index + 1) + ' JSON' : 'Copy input JSON';
    code.setAttribute('aria-label', many ? position + ' Apify input JSON' : 'Complete Apify input JSON');
    code.value = JSON.stringify(part.input, null, 2);
  }
  function resetPart() {
    index = 0;
    update();
  }
  function clear() {
    entries.value = '';
    size.value = '0';
    resetPart();
  }
  feeBox.addEventListener('change', event => {
    if (event.target.tagName === 'SELECT' && event.target.value) {
      plan.value = event.target.value;
      if (entries.value) update();
    }
  });
  kind.addEventListener('change', () => { size.value = '0'; resetPart(); });
  size.addEventListener('change', resetPart);
  range.addEventListener('change', () => { index = Number(range.value); update(); });
  prev.addEventListener('click', () => { if (!prev.disabled) { index--; update(); } });
  next.addEventListener('click', () => { if (!next.disabled) { index++; update(); } });
  plan.addEventListener('change', update);
  entries.addEventListener('input', resetPart);
  // Inserting thousands of lines through the native editor can stall the tab.
  // Replace just the selection in one operation, using only this explicit paste.
  function insertList(event, text) {
    if (!event.cancelable || !text || text.length < 4096 || !/[\r\n]/.test(text)) return;
    event.preventDefault();
    entries.setRangeText(text.replace(/\r\n?/g, '\n'), entries.selectionStart, entries.selectionEnd, 'end');
    resetPart();
  }
  entries.addEventListener('paste', event => insertList(event, event.clipboardData?.getData('text/plain')));
  entries.addEventListener('beforeinput', event => {
    if (!event.isComposing && (event.inputType === 'insertFromPaste' || event.inputType === 'insertText')) {
      insertList(event, event.data);
    }
  });
  get('clear').addEventListener('click', () => { clear(); entries.focus(); });
  view.addEventListener('click', () => { if (code.value) preview(code.hidden); });
  copy.addEventListener('click', async () => {
    update();
    if (!code.value) return;
    const at = revision, copied = range.selectedOptions[0]?.textContent;
    try {
      await navigator.clipboard.writeText(code.value);
      if (at === revision) feedback.textContent = (copied ? copied + ' copied.' : 'Copied.') +
        ' Replace the whole JSON input in Apify and review it before starting.';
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
