// Lists and files stay on this page. Read, copy or export data only at the visitor’s request.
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

  // Accept only the explicit CIN column. Company names, addresses, queries and nested
  // related companies in an export must never add an identifier to the order.
  const fileLimit = 100000;
  const llpin = /^[A-Z]{3}-\d{4}$/;
  function readCins(source, limit = fileLimit) {
    return readRegistrations(source, limit, false);
  }

  // A registrations export can include both companies and limited liability partnerships.
  // Recognize only a complete LLPIN. Malformed or missing identifiers still block the file.
  function readRegistrations(source, limit = fileLimit, acceptPartnerships = true) {
    const raw = source.replace(/^\uFEFF/, '');
    const text = raw.trimStart();
    if (!text || raw.includes('\0')) throw Error('Choose a UTF-8 CSV, JSON array or JSONL export.');
    const ids = [];
    const invalid = row => { throw Error('Check the CIN in data row ' + label(row) + '. Use one 21-character CIN per record.'); };
    const add = value => {
      if (ids.length >= limit) throw Error('Use smaller files, up to ' + label(fileLimit) + ' rows in total.');
      if (typeof value !== 'string') invalid(ids.length + 1);
      if (acceptPartnerships && /^[a-z]{3}-\d{4}$/i.test(value.trim())) {
        ids.push(value.trim().toUpperCase());
        return;
      }
      if (!/^[a-z0-9]{21}$/i.test(value.trim())) invalid(ids.length + 1);
      const id = value.trim().toUpperCase();
      if (!cin.test(id)) invalid(ids.length + 1);
      ids.push(id);
    };
    function column(keys) {
      const normalized = keys.map(key => key.trim().toLowerCase());
      if (normalized.includes('decision') && (normalized.includes('listrows') || normalized.includes('excluderows'))) {
        throw Error('The comparison CSV contains excluded CINs. Choose your original list or lookup export.');
      }
      const hits = keys.filter((_, i) => normalized[i] === 'cin');
      if (hits.length !== 1) throw Error('Include exactly one top-level cin field or column in every record.');
      return hits[0];
    }
    if (/^[\[{]/.test(text)) {
      function parse(str) {
        try { return JSON.parse(str); } catch { throw Error('Check the JSON export. Use a complete array or one record per line.'); }
      }
      function jsonRow(row) {
        if (!row || Array.isArray(row) || typeof row !== 'object') invalid(ids.length + 1);
        add(row[column(Object.keys(row))]);
      }
      if (text.startsWith('[')) {
        for (const row of parse(text)) jsonRow(row);
      } else {
        for (const line of text.split(/\r\n?|\n/)) if (line.trim()) jsonRow(parse(line));
      }
    } else {
      let width, key;
      for (const cells of csvRows(raw)) {
        if (width === undefined) {
          width = cells.length;
          key = cells.indexOf(column(cells));
        } else {
          if (width !== cells.length) throw Error('Wrong number of CSV fields in data row ' + label(ids.length + 1) + '.');
          add(cells[key]);
        }
      }
      if (!width) throw Error('Select a CSV file with a cin column.');
    }
    return ids;
  }

  function* csvRows(raw) {
    // Choose the first separator outside quotes on the header. Never split a quoted
    // address at an embedded comma or line break. Treat malformed rows as an error.
    let separator;
    const bad = () => { throw Error('Check the quotes and columns in the CSV file.'); };
    for (let i = 0; i < raw.length;) {
      const start = i, row = [];
      for (;;) {
        let field = '';
        if (raw[i] === '"') {
          i++;
          for (;;) {
            const end = raw.indexOf('"', i);
            if (end < 0) bad();
            field += raw.slice(i, end);
            i = end + 1;
            if (raw[i] !== '"') break;
            field += '"';
            i++;
          }
        } else {
          const from = i;
          while (i < raw.length && !'\r\n'.includes(raw[i]) &&
                 (separator ? raw[i] !== separator : !',;\t'.includes(raw[i]))) {
            if (raw[i] === '"') bad();
            i++;
          }
          field = raw.slice(from, i);
        }
        row.push(field);
        if (row.length > 10000) bad();
        if (i === raw.length || raw[i] === '\r' || raw[i] === '\n') break;
        if (!separator && ',;\t'.includes(raw[i])) separator = raw[i];
        if (raw[i] !== separator) bad();
        i++;
      }
      if (i !== start) yield row;
      if (raw[i] === '\r') i++;
      if (raw[i] === '\n') i++;
    }
  }

  function compareCins(requested, exclude) {
    const rows = new Map();
    function add(ids, key) {
      for (const id of ids) {
        if (!cin.test(id)) throw Error('Invalid CIN in the comparison.');
        if (!rows.has(id)) rows.set(id, {id, count:0, skip:0});
        rows.get(id)[key]++;
      }
    }
    add(requested, 'count');
    add(exclude, 'skip');
    const keep = [];
    let skipped = 0, skipOnly = 0;
    for (const row of rows.values()) {
      if (row.count && !row.skip) keep.push(row.id);
      else if (row.count) skipped++;
      else skipOnly++;
    }
    const unique = keep.length + skipped;
    return {keep, rows, totals: {rows:requested.length, unique, repeated:requested.length - unique,
      skipped, skipOnly, skipRows:exclude.length, skipUnique:skipped + skipOnly}};
  }

  function compareRegistrations(wanted, excluded) {
    const firms = new Map();
    function group(items, field) {
      const companies = [];
      for (const id of items) {
        if (typeof id !== 'string') throw Error('Invalid identifier in the comparison.');
        if (!llpin.test(id)) { companies.push(id); continue; }
        if (!firms.has(id)) firms.set(id, {id, count:0, skip:0, partnership:true});
        firms.get(id)[field]++;
      }
      return companies;
    }
    const left = group(wanted, 'count'), right = group(excluded, 'skip');
    const result = compareCins(left, right);
    if (firms.size) {
      for (const [id, row] of firms) result.rows.set(id, row);
      result.partnerships = {listed:wanted.length - left.length, excluded:excluded.length - right.length, distinct:firms.size};
    }
    return result;
  }

  function comparisonCsv(comparison) {
    const lines = ['cin,listRows,excludeRows,decision'];
    for (const {id, count, skip, partnership} of comparison.rows.values()) {
      lines.push([id, count, skip, partnership ? 'llpin' : !count ? 'outside' : skip ? 'exclude' : 'keep'].join(','));
    }
    return lines.join('\r\n') + '\r\n';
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
    if (typeof module !== 'undefined') module.exports = { prepare, partOf, cost, money, readCins, readRegistrations, compareCins, compareRegistrations, comparisonCsv };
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
  // This form only prepares a list. Missing rows are not proof that another paid run is needed.
  const picker = get('files'), source = get('source'), skip = get('skip'), apply = get('apply');
  const info = get('file-info'), report = get('report'), imported = get('imported');
  let fileRevision = 0, comparison, download;

  function forgetFiles(clearSelection = true) {
    fileRevision++;
    comparison = null;
    if (download) URL.revokeObjectURL(download);
    download = null;
    if (clearSelection) source.value = skip.value = '';
    get('file-actions').hidden = get('file-help').hidden = apply.hidden = report.hidden = true;
    report.removeAttribute('href');
    info.removeAttribute('data-error');
    info.replaceChildren();
    apply.textContent = '';
  }
  function lockFiles() {
    const busy = Boolean(entries.value.trim());
    source.disabled = skip.disabled = busy;
    get('unlock').hidden = !busy;
  }
  function edited() {
    forgetFiles();
    imported.textContent = '';
    imported.hidden = true;
    lockFiles();
    resetPart();
  }
  function message(main, detail = '') {
    info.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = main;
    info.append(heading, detail);
  }
  async function readFiles() {
    forgetFiles(false);
    if (entries.value.trim()) { forgetFiles(); lockFiles(); return; }
    const request = fileRevision, wanted = [...source.files], excluded = [...skip.files];
    const files = [...wanted, ...excluded];
    if (!files.length) return;
    get('file-actions').hidden = false;
    if (!wanted.length) { message('Choose the CINs to check first.'); return; }
    if (files.length > 200 || files.reduce((sum, file) => sum + file.size, 0) > 50 * 1024 * 1024) {
      message('Choose up to 200 files totalling at most 50 MiB.');
      info.setAttribute('data-error', '');
      return;
    }
    message('Comparing on this device…');
    const left = [], right = [];
    for (const [i, file] of files.entries()) {
      let bytes;
      try { bytes = await file.arrayBuffer(); } catch { /* File may have moved. */ }
      if (request !== fileRevision) return;
      try {
        if (!bytes) throw Error('Could not read this file. Choose it again.');
        const ids = readRegistrations(new TextDecoder('utf-8', {fatal:true}).decode(bytes), fileLimit - left.length - right.length);
        if (!ids.length) throw Error('The file has no data rows. Check the export and select the files again.');
        const target = i < wanted.length ? left : right;
        for (const id of ids) target.push(id);
      } catch (e) {
        const number = i < wanted.length ? 'List file ' + label(i + 1) : 'Exclusion file ' + label(i - wanted.length + 1);
        message(number + ' could not be used.', e instanceof TypeError ? 'Choose a UTF-8 file.' : e.message);
        info.setAttribute('data-error', '');
        return;
      }
    }
    const result = compareRegistrations(left, right);
    const {totals:t, keep, partnerships} = result;
    let detail = label(t.rows) + (t.rows === 1 ? ' row' : ' rows') + ' in the list. ' + label(t.unique) +
      (t.unique === 1 ? ' distinct CIN' : ' distinct CINs') + ' after removing ' +
      label(t.repeated) + (t.repeated === 1 ? ' repeat. ' : ' repeats. ');
    if (partnerships) {
      const omitted = (n, where) => label(n) + (n === 1 ? ' LLP row' : ' LLP rows') + where;
      const notes = [];
      if (partnerships.listed) notes.push(omitted(partnerships.listed, ' from the list'));
      if (partnerships.excluded) notes.push(omitted(partnerships.excluded, ' from exclusions'));
      detail = 'Company lookups leave out ' + notes.join(' and ') + '. The CSV marks these rows as “llpin”. ';
      if (t.unique) detail += label(t.unique) + (t.unique === 1 ? ' distinct company CIN. ' : ' distinct company CINs. ');
      if (t.repeated) detail += label(t.repeated) + (t.repeated === 1 ? ' repeat removed. ' : ' repeats removed. ');
      if (t.skipped) detail += label(t.skipped) + ' excluded by CIN. ';
      if (t.skipOnly) detail += label(t.skipOnly) + (t.skipOnly === 1 ? ' CIN appears' : ' CINs appear') + ' only in exclusions. ';
      if (t.unique && t.skipRows && !t.skipped) detail += 'No overlapping CINs. Check the selected files. ';
    }
    if (!partnerships && t.skipRows) detail += label(t.skipped) + ' excluded by CIN. ' + label(t.skipOnly) +
      (t.skipOnly === 1 ? ' appears' : ' appear') + ' only in the exclusion files. ' +
      (!t.skipped ? 'No overlap. Check that you selected the right files. ' : '');
    if (!keep.length) detail += 'Nothing to look up. Do not submit an empty input.';
    message(keep.length ? label(keep.length) + (keep.length === 1 ? ' CIN to review' : ' CINs to review') : t.unique ? 'All CINs excluded' : 'No company CINs in the list', detail);
    download = URL.createObjectURL(new Blob([comparisonCsv(result)], {type:'text/csv;charset=utf-8'}));
    report.href = download;
    report.hidden = get('file-help').hidden = false;
    if (keep.length) {
      comparison = result;
      apply.textContent = 'Use ' + label(keep.length) + (keep.length === 1 ? ' CIN' : ' CINs') + (partnerships ? ' only' : '');
      apply.hidden = false;
    }
  }
  for (const control of [source, skip]) control.addEventListener('change', readFiles);
  get('discard').addEventListener('click', () => { forgetFiles(); source.focus(); });
  apply.addEventListener('click', () => {
    if (!comparison || !comparison.keep.length || entries.value.trim()) return;
    const {totals:t, keep, partnerships} = comparison;
    kind.value = 'cins';
    entries.value = keep.join('\n');
    size.value = keep.length > 500 ? '500' : '0';
    forgetFiles();
    picker.open = false;
    imported.textContent = 'From files · ' + label(t.rows) + ' rows · ' + label(t.repeated) +
      ' repeated · ' + label(t.skipped) + ' excluded · ' + label(keep.length) + ' kept. Review the input below.';
    if (partnerships) imported.textContent += ' LLP rows left out of the lookup · ' + label(partnerships.listed) +
      ' from the list and ' + label(partnerships.excluded) + ' from exclusions.';
    imported.hidden = false;
    lockFiles();
    resetPart();
    plan.focus();
  });
  function openFiles() {
    if (location.hash === '#company-files') picker.open = true;
  }
  window.addEventListener('hashchange', openFiles);
  function clear() {
    entries.value = '';
    size.value = '0';
    edited();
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
  entries.addEventListener('input', edited);
  // Inserting thousands of lines through the native editor can stall the tab.
  // Replace just the selection in one operation, using only this explicit paste.
  function insertList(event, text) {
    if (!event.cancelable || !text || text.length < 4096 || !/[\r\n]/.test(text)) return;
    event.preventDefault();
    entries.setRangeText(text.replace(/\r\n?/g, '\n'), entries.selectionStart, entries.selectionEnd, 'end');
    edited();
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
  openFiles();
})();
