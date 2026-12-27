/* File-only Etimad award comparison. No requests, accounts or browser storage. */
(() => {
  'use strict';
  const fileLimit = 25 * 1024 * 1024;
  const pageSize = 6;
  const money = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 8});
  const integer = new Intl.NumberFormat('en-US');
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\u0640\u064b-\u065f]/g, '')
    .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 1632));
  const record = value => value && typeof value === 'object' && !Array.isArray(value);
  const blank = value => value == null || value === '';
  function read(text) {
    const trimmed = text.replace(/^\ufeff/, '').trim();
    if (!trimmed) throw new Error('The file is empty. Choose an export with at least one tender.');
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      try {
        parsed = trimmed.split(/\r?\n/).filter(line => line.trim()).map(line => JSON.parse(line));
      } catch {
        throw new Error('Could not read the file. Use a complete JSON array or one JSON object per line.');
      }
    }
    const values = Array.isArray(parsed) ? parsed : [parsed];
    if (!values.length) throw new Error('This export contains no rows. Check the run and its filters.');
    const seen = new Set();
    const rows = [];
    for (const [index, data] of values.entries()) {
      const fail = message => { throw new Error('Row ' + (index + 1) + '. ' + message); };
      if (!record(data) || !('tenderId' in data)) fail('Select an Etimad JSON export with tenderId and all fields.');
      const id = data.tenderId;
      if (!((typeof id === 'string' && /^\d+$/.test(id)) || (Number.isSafeInteger(id) && id >= 0))) {
        fail('The tender ID is missing or invalid.');
      }
      const key = String(id).replace(/^0+(?=\d)/, '');
      if (seen.has(key)) fail('Repeated tender ID. Keep one version of each tender before comparing.');
      seen.add(key);
      const number = value => {
        if (blank(value)) return null;
        if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER) {
          fail('Amounts must be numbers in SAR or empty. Use the original JSON export.');
        }
        return value;
      };
      const label = value => {
        if (blank(value)) return '';
        if (typeof value === 'string' || Number.isSafeInteger(value)) return String(value);
        return fail('Use an unmodified export with the original text fields.');
      };
      const list = (key, award = false) => {
        if (data[key] == null) return [];
        if (!Array.isArray(data[key]) || !data[key].every(record)) fail('Keep ' + key + ' as a JSON list.');
        return data[key].map(item => ({
          supplier: label(item.supplier), offer: number(item.offerSar),
          ...(award ? {amount: number(item.awardSar)} : {result: label(item.technicalResult)})
        }));
      };
      const winners = list('awardedSuppliers', true);
      const bids = list('bidders');
      const total = number(data.awardTotalSar);
      const low = number(data.lowestOfferSar);
      const comparison = total == null || low == null ? 'missing' : total === low ? 'same' : 'different';
      const ref = label(data.referenceNumber);
      const title = label(data.name);
      const agency = label(data.agency);
      const published = label(data.publishedDate);
      const names = winners.map(w => w.supplier).filter(Boolean);
      const text = [id, ref, title, agency, ...names, ...bids.map(b => b.supplier)].join(' ');
      rows.push({id: String(id), ref, title, agency, published, winners, bids, total, low, comparison,
        search: normalize(text)});
    }
    return rows;
  }
  function select(rows, term = '', which = 'all') {
    const query = normalize(term.trim());
    // Arabic contracts the preposition and definite article, e.g. الطيران in للطيران.
    const alternate = /^ال[\u0621-\u064a]{2}/.test(query) ? 'ل' + query.slice(1) : '';
    return rows.filter(row => (which === 'all' || row.comparison === which) &&
      (!query || row.search.includes(query) || (alternate && row.search.includes(alternate))));
  }
  function counts(rows) {
    const sums = {rows: rows.length, winners: 0, awards: 0, bidders: 0, comparable: 0, different: 0};
    for (const row of rows) {
      sums.winners += Number(row.winners.length > 0);
      sums.awards += row.winners.length;
      sums.bidders += row.bids.length;
      sums.comparable += Number(row.comparison !== 'missing');
      sums.different += Number(row.comparison === 'different');
    }
    return sums;
  }
  // Preserve Unicode names, field boundaries and line breaks. Store formula-like text as text.
  function cell(value) {
    if (value == null) return '';
    if (typeof value === 'number') return String(value);
    const text = String(value).replace(/\0/g, '');
    const safe = /^[\s\p{Cf}]*[=+\-@＝＋－＠]/u.test(text) || /^[\t\r\n]/.test(text) ? "'" + text : text;
    return '"' + safe.replace(/"/g, '""') + '"';
  }
  function csv(rows, which) {
    const fields = {
      tenders: ['name','agency','publishedDate','awardTotalSar','lowestOfferSar','comparison','winnerRows','bidderRows'],
      awards: ['supplier','awardSar','offerSar'],
      bids: ['supplier','offerSar','technicalResult']
    };
    if (!Object.hasOwn(fields, which)) throw new Error('Unknown table.');
    const out = [['tenderId','referenceNumber',...fields[which]].join(',')];
    for (const row of rows) {
      const push = (...rest) => out.push([row.id,row.ref,...rest].map(cell).join(','));
      if (which === 'tenders') {
        push(row.title, row.agency, row.published, row.total, row.low, row.comparison, row.winners.length, row.bids.length);
      } else if (which === 'awards') {
        for (const w of row.winners) push(w.supplier, w.amount, w.offer);
      } else {
        for (const b of row.bids) push(b.supplier, b.offer, b.result);
      }
    }
    return '\ufeff' + out.join('\r\n') + '\r\n';
  }
  const exampleCodes = ['016002000000', '162000000000'];
  // Preserve every leading zero. The old Actor normalizes punctuation in watchlist names.
  function historyInput(directory, selected, year, limit) {
    if (!Array.isArray(selected) || !selected.length || selected.length > 2 || new Set(selected).size !== selected.length
      || selected.some(code => typeof code !== 'string' || !/^[0-9]{12}$/.test(code) || !directory.has(code))) return null;
    if (!['2023', '2024', '2025', '2026'].includes(year) || ![5, 24, 50, 100, 250, 500].includes(limit)) return null;
    const agencies = [...selected].sort();
    return {
      stage:'awarded', publishedWithin:'any', fromDate:year + '-01-01', toDate:year + '-12-31',
      agencies, includeDetails:true, onlyNew:true, stateName:'awards-' + year + '-' + agencies.join('-'),
      maxItems:limit, estimateOnly:true
    };
  }

  function searchAgencies(directory, query) {
    const clean = s => normalize(s).replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي')
      .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 1776)).replace(/\s+/g, ' ').trim();
    const term = clean(query);
    if (!term) return [];
    const matches = [];
    for (const [code, name] of directory) {
      if (code.includes(term) || clean(name).includes(term)) matches.push([code, name]);
    }
    return matches;
  }

  function setupHistory(box) {
    const get = selector => box.querySelector(selector);
    const entries = JSON.parse(box.dataset.historyDirectory);
    const directory = new Map(entries);
    if (directory.size !== entries.length || !exampleCodes.every(id => directory.has(id))) return;
    const year = get('[data-year]'), limit = get('[data-limit]');
    const choices = get('[data-chosen]'), lookup = get('[data-lookup]'), list = get('[data-matches]');
    const query = get('[data-agency-search]'), cancel = get('[data-cancel-search]'), clear = get('[data-clear-agencies]');
    const output = get('[data-history-json]'), offer = get('[data-offer]'), copy = get('[data-copy-history]');
    const message = get('[data-history-message]'), copied = get('[data-copied]'), help = get('[data-estimate-help]');
    let selected = [...exampleCodes], revision = 0;
    const choice = (code, name, active) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.code = code;
      const label = document.createElement('bdi'), number = document.createElement('span'), action = document.createElement('span');
      label.lang = 'ar';
      label.dir = 'rtl';
      label.textContent = name;
      const caption = document.createElement('span');
      caption.className = 'eh-name';
      caption.append(label);
      if (exampleCodes.includes(code)) {
        const translated = document.createElement('small');
        translated.textContent = code === exampleCodes[0] ? 'General Authority for Statistics' : 'Digital Government Authority';
        caption.append(translated);
      }
      number.textContent = code;
      number.className = 'eh-code';
      action.textContent = active ? 'Remove' : 'Add';
      action.className = 'eh-action';
      btn.append(caption, number, action);
      btn.addEventListener('click', () => {
        selected = active ? selected.filter(s => s !== code) : [...selected, code];
        query.value = '';
        refresh();
        if (selected.length < 2) query.focus();
        else year.focus();
      });
      return btn;
    };
    function refresh() {
      revision++;
      // Clear all old consent and fee text before reading the next selection.
      output.textContent = copied.textContent = help.textContent = '';
      offer.hidden = copy.disabled = true;
      choices.replaceChildren(...selected.map(code => choice(code, directory.get(code), true)));
      clear.disabled = !selected.length;
      clear.textContent = selected.length === 2 ? 'Search other agencies' : 'Clear selection';
      lookup.hidden = selected.length === 2;
      const typing = !!query.value.trim();
      cancel.hidden = !typing;
      const results = searchAgencies(directory, query.value).filter(([code]) => !selected.includes(code));
      list.replaceChildren(...results.slice(0, 6).map(([code, name]) => choice(code, name, false)));
      get('#agency-matches').textContent = !typing ? 'Enter part of the name or code to find another agency.'
        : !results.length ? 'No other matching agency in this directory. Check the name or clear your search.'
        : results.length > 6 ? 'Showing six of ' + integer.format(results.length) + ' matches. Type more to narrow the list.'
        : results.length === 1 ? 'One matching agency.' : results.length + ' matching agencies.';
      const order = historyInput(directory, selected, year.value, Number(limit.value));
      message.textContent = typing ? 'Add an agency or clear the search to prepare your quote.'
        : !order ? 'Choose an agency and a valid batch size to get the quote input.' : '';
      message.hidden = !message.textContent;
      if (!order || typing) return;
      get('[data-max]').textContent = 'Up to $' + (order.maxItems / 100).toFixed(2);
      help.textContent = 'Includes details at $0.01 per tender when available. '
        + (order.maxItems >= 250 ? 'Large batches may exceed the one-hour default. Try a smaller one first. ' : '')
        + 'Check the estimate for your plan before any purchase.';
      output.textContent = JSON.stringify(order, null, 2);
      offer.hidden = copy.disabled = false;
    }
    box.addEventListener('submit', e => e.preventDefault());
    clear.addEventListener('click', () => {
      selected = [];
      query.value = '';
      refresh();
      query.focus();
    });
    get('[data-sample-agencies]').addEventListener('click', () => {
      selected = [...exampleCodes];
      year.value = '2023';
      limit.value = '50';
      query.value = '';
      refresh();
      year.focus();
    });
    cancel.addEventListener('click', () => { query.value = ''; refresh(); query.focus(); });
    for (const el of [year, limit, query]) el.addEventListener('input', refresh);
    copy.addEventListener('click', async () => {
      const requested = historyInput(directory, selected, year.value, Number(limit.value));
      if (!requested || query.value.trim() || copy.disabled || JSON.stringify(requested, null, 2) !== output.textContent) {
        refresh();
        return;
      }
      const current = revision;
      const text = output.textContent;
      try {
        await navigator.clipboard.writeText(text);
        if (current === revision) copied.textContent = 'Quote input copied.';
      } catch {
        if (current !== revision) return;
        get('details').open = true;
        const range = document.createRange();
        range.selectNodeContents(output);
        const selection = window.getSelection();
        if (selection) { selection.removeAllRanges(); selection.addRange(range); }
        copied.textContent = 'Copy the JSON below manually.';
      }
    });
    refresh();
    box.hidden = false;
    const fallback = document.querySelector('[data-static-quote]');
    if (fallback) fallback.hidden = true;
  }

  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = {read, select, counts, csv, cell, pageSize, fileLimit, historyInput, searchAgencies};
    return;
  }
  const historyBox = document.querySelector('[data-history]');
  if (historyBox) {
    try { setupHistory(historyBox); } catch { historyBox.hidden = true; }
  }
  const form = document.querySelector('[data-awards]');
  if (!form) return;
  const find = selector => form.querySelector(selector);
  const file = find('[type=file]'), term = find('[type=search]'), which = find('select');
  const results = find('[data-results]'), panel = find('[data-panel]');
  const note = find('[data-note]'), summary = find('[data-summary]');
  const prev = find('[data-prev]'), next = find('[data-next]');
  const buttons = [...form.querySelectorAll('[data-file]')];
  const element = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const amount = value => value == null ? 'Unavailable' : 'SAR ' + money.format(value);
  function renderRow(row) {
    const item = element('section', null, 'aw-row');
    const header = element('div', null, 'aw-line');
    const ref = element('bdi', row.ref || row.id, 'aw-ref');
    ref.dir = 'ltr';
    const tags = {missing: 'Missing comparison', different: 'Amount differs', same: 'Same amount'};
    const tag = element('span', tags[row.comparison], 'aw-tag aw-' + row.comparison);
    header.append(ref, tag);
    const title = element('strong', row.title || row.agency || 'Tender ' + row.id);
    title.dir = 'auto';
    const amounts = element('dl');
    for (const [name, value] of [['Lowest offer',row.low],['Award total',row.total]]) {
      const pair = element('div');
      pair.append(element('dt', name), element('dd', amount(value)));
      amounts.append(pair);
    }
    item.append(header, title, amounts);
    const winners = element('div', null, 'aw-winners');
    winners.append(element('span', row.winners.length ? 'Awarded to' : 'No supplier award in this row'));
    for (const winner of row.winners) {
      const name = element('bdi', winner.supplier || 'Supplier name missing');
      const line = element('div');
      line.append(name);
      if (row.winners.length > 1 || winner.amount !== row.total) line.append(' · ' + amount(winner.amount));
      winners.append(line);
    }
    item.append(winners);
    if (row.bids.length) {
      const offers = element('details');
      offers.append(element('summary', 'Offers and technical results (' + integer.format(row.bids.length) + ')'));
      offers.addEventListener('toggle', () => {
        if (!offers.open || offers.children.length > 1) return;
        const list = element('ol');
        for (const bid of row.bids) {
          const line = element('li');
          line.append(element('bdi', bid.supplier || 'Supplier name missing'), ' · ' + amount(bid.offer));
          if (bid.result) line.append(' · ', element('bdi', bid.result));
          list.append(line);
        }
        offers.append(list);
      });
      item.append(offers);
    }
    return item;
  }
  let all = [], rows = [], page = 0, version = 0;
  function render() {
    const totals = counts(rows);
    for (const metric of form.querySelectorAll('[data-count]')) {
      const key = metric.dataset.count;
      metric.textContent = key === 'different'
        ? (totals.comparable ? integer.format(totals.different) + ' of ' + integer.format(totals.comparable) : 'N/A')
        : integer.format(totals[key]);
    }
    const pages = Math.ceil(rows.length / pageSize);
    const end = Math.min(rows.length, (page + 1) * pageSize);
    const start = page * pageSize;
    summary.textContent = !rows.length ? 'No matching rows. Change the search or filter.'
      : 'Showing ' + integer.format(start + 1) + '–' + integer.format(end) + ' of ' + integer.format(rows.length) +
        ' matches. ' + integer.format(totals.comparable) + ' have both amounts.';
    results.replaceChildren(...rows.slice(start, end).map(renderRow));
    find('.aw-pages').hidden = pages <= 1;
    find('[data-page]').textContent = pages > 1 ? (page + 1) + ' / ' + pages : '';
    prev.disabled = page <= 0;
    next.disabled = page >= pages - 1;
    for (const btn of buttons) {
      const key = btn.dataset.file;
      const [name,n] = {tenders:['Tenders',totals.rows], awards:['Winners',totals.awards], bids:['Bids',totals.bidders]}[key];
      btn.textContent = name + ' (' + integer.format(n) + ')';
      btn.disabled = !n;
    }
  }
  function filter() {
    page = 0;
    rows = select(all, term.value, which.value);
    render();
  }
  function replace(text, label) {
    all = read(text);
    term.value = '';
    which.value = 'all';
    filter();
    note.textContent = label + ' · ' + integer.format(all.length) + ' tenders' +
      (all.some(r => r.winners.length || r.bids.length || r.total != null || r.low != null)
        ? '' : '. No bids or award amounts found. Check that you exported all fields with includeDetails on.');
    panel.hidden = false;
  }
  function clear() {
    version++;
    all = [];
    term.value = '';
    which.value = 'all';
    filter();
    panel.hidden = true;
    file.value = '';
    note.removeAttribute('data-error');
  }
  function examples() {
    clear();
    replace(form.dataset.examples, 'December examples');
  }
  form.addEventListener('submit', event => event.preventDefault());
  file.addEventListener('change', async () => {
    const source = file.files[0];
    if (!source) return;
    clear();
    const current = version;
    note.textContent = 'Reading file locally…';
    try {
      if (source.size > fileLimit) throw new Error('This file exceeds 25 MiB. Export a smaller batch and try again.');
      const text = await source.text();
      if (current !== version) return;
      replace(text, 'Your export');
    } catch (error) {
      if (current !== version) return;
      clear();
      note.setAttribute('data-error','');
      note.textContent = error instanceof Error && error.name === 'Error'
        ? error.message : 'Could not read this file. Choose a smaller JSON or JSONL export.';
    }
  });
  find('[data-reset]').addEventListener('click', examples);
  term.addEventListener('input', filter);
  which.addEventListener('change', filter);
  function go(n) {
    page += n;
    render();
    summary.tabIndex = -1;
    summary.focus({preventScroll:true});
    summary.scrollIntoView({block:'nearest'});
  }
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.file;
      const blob = new Blob([csv(rows, key)], {type:'text/csv;charset=utf-8'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'etimad-' + key + '.csv';
      form.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    });
  }
  examples();
  form.hidden = false;
})();
