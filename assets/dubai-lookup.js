/* DLD sales coverage. Only the signed-off static count file is fetched. No calls to Apify. */
(() => {
  'use strict';
  const MONTHS = 'January February March April May June July August September October November December'.split(' ');
  const STAGES = ['sales', 'ready', 'offplan'];
  const TIERS = ['free', 'starter', 'scale', 'business'];
  // Match the one-run sales planner. The last dollar of headroom lets the
  // export finish delivering rows after the chargeable part.
  const salesLimitCents = 19900;
  const ALIASES = new Map([['jumeirah village circle', 'jvc'], ['jumeirah village triangle', 'jvt'],
    ['jumeirah lakes towers', 'jlt'], ['dubai production city', 'impz']]);
  const int = v => v.toLocaleString('en-US');
  const usd = cents => '$' + (cents / 100).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const normalize = name => (name || '').normalize('NFC').toLowerCase().trim().replace(/\s+/gu, ' ');
  const tokens = name => normalize(name).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const sum = list => list.reduce((s, v) => s + v, 0);
  const invalid = () => { throw Error('Check the published sales counts.'); };
  const validDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)
    && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;

  // Each sparse triple holds the month number, ready rows and off-plan rows.
  function build(data) {
    if (data?.version !== 1 || !validDate(data.end) || !data.end.startsWith('2026-')
        || typeof data.partial !== 'boolean' || (data.partial && data.end !== '2026-12-31')) invalid();
    const length = Number(data.end.slice(5, 7));
    function series(flat) {
      const counts = Array.from({length}, () => [0, 0, 0]);
      if (!Array.isArray(flat) || flat.length % 3) invalid();
      for (let i = 0; i < flat.length; i += 3) {
        const [m, a, b] = flat.slice(i, i + 3);
        if (![m, a, b].every(x => Number.isSafeInteger(x) && x >= 0 && x <= 10000000)
            || !m || m > length || !a && !b || i && m <= flat[i - 3]) invalid();
        counts[m - 1] = [a + b, a, b];
      }
      return counts;
    }
    function add(to, from) {
      from.forEach((r, i) => r.forEach((count, k) => { to[i][k] += count; }));
    }
    const city = series(data.city), totals = series([]), entries = [], keys = new Set();
    const projectAreas = new Map();
    function entry(area, project, counts) {
      const a = normalize(area), p = normalize(project);
      const identity = JSON.stringify([a, p]);
      if (!a || project !== null && !p || keys.has(identity)) invalid();
      keys.add(identity);
      const total = sum(counts.map(r => r[0]));
      if (!total) invalid();
      const words = [tokens(project), tokens(area), ALIASES.get(a) || ''].join(' ').trim();
      const row = {area, project, counts, total, words, name: tokens(project || area)};
      entries.push(row);
      if (p) projectAreas.set(p, (projectAreas.get(p) || 0) + 1);
      return row;
    }
    for (const [area, unnamed, projects] of data.areas) {
      const counts = series(unnamed);
      for (const [name, flat] of projects) add(counts, entry(area, name, series(flat)).counts);
      entry(area, null, counts);
      add(totals, counts);
    }
    if (!entries.length || totals.some((r, i) => r.some((v, j) => v !== city[i][j]))) invalid();
    return {city, entries, projectAreas, end: data.end, partial: data.partial};
  }

  function search(index, input) {
    const text = tokens(input);
    if (!text) return [];
    const words = text.split(' ');
    const score = e => e.name === text ? 0 : !e.project && ALIASES.get(normalize(e.area)) === text ? 1
      : e.name.startsWith(text) ? 2 : e.name.includes(text) ? 3 : 4;
    return index.entries.filter(e => words.every(w => e.words.includes(w)))
      .sort((a, b) => score(a) - score(b) || b.total - a.total || a.area.localeCompare(b.area));
  }

  function selection(index, place, stage, month, tier, rates) {
    const col = STAGES.indexOf(stage);
    const rate = rates[[0, 0, 1, 2][TIERS.indexOf(tier)]];
    if (col < 0 || !TIERS.includes(tier) || !Number.isSafeInteger(rate) || rate < 1
        || !Number.isInteger(month) || month < 0 || month > index.city.length) invalid();
    const startMonth = month || 1;
    const first = '2026-' + String(startMonth).padStart(2, '0') + '-01';
    const end = !month || month === index.city.length ? index.end
      : new Date(Date.UTC(2026, month, 0)).toISOString().slice(0, 10);
    const values = place.counts.map(m => m[col]);
    const selected = row => month ? row[month - 1] : sum(row);
    const matches = selected(values), billable = selected(index.city.map(m => m[col]));
    if (matches > billable || !Number.isSafeInteger(rate * billable)) invalid();
    // The citywide selection determines the fee before any local filtering.
    const capped = rate * billable > (salesLimitCents - 100) * 10000;
    const cents = capped ? salesLimitCents : Math.ceil(rate * billable / 10000);
    const plan = matches ? '/dubai-property-data/?sales=' + [stage, first, end, tier].join('~') + '#sales-planner' : '';
    return {place, values, matches, billable, cents, capped, rate,
      first, end, stage, tier, plan, partial: end === index.end && index.partial};
  }

  // Retain the original JSON for each match. Re-encoding large IDs as JS numbers can lose precision.
  function filterFile(text, choice) {
    const input = text.trim();
    const matches = [];
    const area = normalize(choice.place.area), project = normalize(choice.place.project);
    let count = 0, sales = 0, hasProjectField = false;
    const malformed = () => { throw Error('Use an unmodified Dubai transactions JSON array or JSONL export with dates, area, group and offPlan.'); };
    function accept(raw) {
      let r;
      try { r = JSON.parse(raw); } catch { malformed(); }
      if (!r || !['Sales', 'Mortgage', 'Gifts'].includes(r.group) || !validDate(r.transactionDate)
          || typeof r.transactionNumber !== 'string' || !r.transactionNumber.trim()) malformed();
      count++;
      if (r.group !== 'Sales') return;
      if (typeof r.offPlan !== 'boolean' || typeof r.area !== 'string' || !normalize(r.area)
          || (r.project != null && typeof r.project !== 'string')) malformed();
      sales++;
      if (Object.hasOwn(r, 'project')) hasProjectField = true;
      if (r.transactionDate < choice.first || r.transactionDate > choice.end || normalize(r.area) !== area) return;
      if (project && normalize(r.project) !== project) return;
      if (choice.stage !== 'sales' && r.offPlan !== (choice.stage === 'offplan')) return;
      matches.push(raw);
    }
    if (!input) malformed();
    if (input.startsWith('[')) {
      if (!input.endsWith(']')) malformed();
      // Split a full JSON array only on top-level commas. Parsing each complete record rejects invalid JSON.
      let start = 1, depth = 0, string = false;
      for (let i = 1; i < input.length - 1; i++) {
        const c = input[i];
        if (string) {
          if (c === '\\') i++;
          else if (c === '"') string = false;
        } else if (c === '"') string = true;
        else if (c === '{' || c === '[') depth++;
        else if (c === '}' || c === ']') depth--;
        else if (c === ',' && !depth) {
          accept(input.slice(start, i).trim());
          start = i + 1;
        }
        if (depth < 0) malformed();
      }
      if (depth || string) malformed();
      const last = input.slice(start, -1).trim();
      if (start !== 1 || last) accept(last);
    } else {
      for (const line of input.split(/\r?\n/)) if (line.trim()) accept(line);
    }
    if (project && sales && !hasProjectField) throw Error('The export lacks the project field. Select an area or use a file with project names.');
    return {count, matches};
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = {build, search, selection, filterFile, normalize};
    return;
  }
  const panel = document.querySelector('[data-dld-find]');
  if (!panel) return;
  const get = id => document.getElementById('dld-' + id);
  function make(tag, text) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function setup(index, rates) {
    const query = get('search'), options = get('options'), hint = get('hint');
    const stage = get('stage'), period = get('period'), tier = get('tier'), choice = get('choice');
    const file = get('file'), save = get('download'), status = get('status'), bars = get('bars');
    const initial = index.entries.find(e => !e.project && normalize(e.area) === 'business bay');
    if (!initial) invalid();
    const lastMonth = index.city.length - 1;
    const shortMonth = index.partial || new Date(Date.parse(index.end) + 86400000).getUTCMonth() === lastMonth;
    if (shortMonth) get('caption').textContent += ' *' + MONTHS[lastMonth] + ' covers days 1–'
      + Number(index.end.slice(-2)) + (index.partial ? ', with a partial last day.' : '.');
    let selected, current, revision = 0, url;
    function forget() {
      revision++;
      if (url) URL.revokeObjectURL(url);
      url = null;
      save.hidden = true;
      save.removeAttribute('href');
      file.value = status.textContent = '';
    }
    function hide() {
      forget();
      selected = current = null;
      choice.hidden = true;
      get('plan').removeAttribute('href');
      options.replaceChildren();
    }
    function update() {
      forget();
      current = selection(index, selected, stage.value, Number(period.value), tier.value, rates);
      const {matches, billable, cents, first, end, values, plan, rate, partial} = current;
      const maximum = Math.max(1, ...values);
      get('matches').textContent = int(matches);
      get('city').textContent = int(billable);
      get('cost').textContent = current.capped ? 'at most $199' : usd(cents);
      get('fee').textContent = first + ' to ' + end + '. Estimated at $' + (rate / 1000).toFixed(2)
        + ' per 1,000 paid citywide rows. '
        + (current.capped ? 'One run costs at most $199. Each separate run has its own limit. ' : 'Rounded up to cents. ')
        + 'Filter by place after download. '
        + 'Counts can change. The quote may include extra days.' + (partial ? ' The last day is partial.' : '');
      const warning = get('warning');
      const warn = matches ? '' : 'No matching sales in this selection. Try another month, area or stage before ordering.';
      warning.textContent = warn;
      warning.hidden = !warn;
      get('next').hidden = !plan;
      if (plan) get('plan').setAttribute('href', plan);
      else get('plan').removeAttribute('href');
      const prior = document.activeElement;
      const focus = bars.contains(prior) ? prior.dataset.month : null;
      bars.replaceChildren(...values.map((value, i) => {
        const button = make('button');
        button.type = 'button';
        button.dataset.month = String(i + 1);
        button.setAttribute('aria-pressed', String(Number(period.value) === i + 1));
        button.setAttribute('aria-label', period.options[i + 1].text + ', ' + int(value) + ' matching rows');
        button.title = button.getAttribute('aria-label');
        const column = make('span');
        column.className = 'dld-column';
        const bar = make('span');
        bar.style.height = value ? Math.max(3, Math.round(100 * value / maximum)) + '%' : '0%';
        column.append(bar);
        button.append(make('strong', int(value)), column, make('span', MONTHS[i].slice(0, 3) + (shortMonth && i === lastMonth ? '*' : '')));
        button.addEventListener('click', () => {
          period.value = period.value === button.dataset.month ? '0' : button.dataset.month;
          update();
        });
        return button;
      }));
      if (focus) bars.children[Number(focus) - 1].focus({preventScroll:true});
    }
    function select(e) {
      selected = e;
      options.replaceChildren();
      hint.textContent = '';
      get('name').textContent = e.project || e.area;
      const repeated = index.projectAreas.get(normalize(e.project));
      get('kind').textContent = !e.project ? 'Whole area, including unnamed projects'
        : e.area + (repeated > 1 ? '. This name appears in ' + int(repeated) + ' areas. Only this one is counted.' : '');
      choice.hidden = false;
      update();
    }
    function reset() {
      query.value = '';
      stage.value = 'sales';
      period.value = index.city.length >= 10 ? '10' : '0';
      tier.value = 'starter';
      select(initial);
    }
    const all = make('option', 'All dates');
    all.value = '0';
    period.append(all);
    index.city.forEach((_, i) => {
      const short = i === lastMonth && shortMonth;
      const item = make('option', short ? MONTHS[i].slice(0, 3) + ' 1–' + Number(index.end.slice(-2))
        + (index.partial ? ' (partial)' : '') : MONTHS[i]);
      item.value = String(i + 1);
      period.append(item);
    });
    function results() {
      hide();
      const hits = search(index, query.value);
      if (!hits.length) {
        hint.textContent = query.value.trim() ? 'No match in this snapshot. Try part of the project or area name.'
          : 'Type an area or a project. Reset shows Business Bay in October.';
        return;
      }
      hint.textContent = (hits.length > 8 ? 'First 8 of ' : '') + int(hits.length)
        + (hits.length === 1 ? ' match' : ' matches') + '. Choose a result. Counts cover all dates and stages.';
      for (const e of hits.slice(0, 8)) {
        const row = make('button');
        row.type = 'button';
        const text = make('span');
        text.append(make('strong', e.project || e.area), make('small', e.project ? e.area : 'Entire area'));
        row.append(text, make('span', int(e.total)));
        row.addEventListener('click', () => {
          select(e);
          query.value = e.project || e.area;
          stage.focus({preventScroll:true});
        });
        options.append(row);
      }
    }
    query.addEventListener('input', results);
    query.addEventListener('keydown', e => {
      if (e.key === 'Escape') reset();
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        e.preventDefault();
        if (!options.firstChild) results();
        options.firstChild?.focus();
      }
    });
    get('clear').addEventListener('click', () => { reset(); query.focus(); });
    for (const control of [stage, period, tier]) control.addEventListener('change', update);
    file.addEventListener('change', async () => {
      const source = file.files[0];
      forget();
      if (!source || !current) return;
      const id = revision, snapshot = current;
      if (source.size > 50 * 1024 * 1024) {
        status.textContent = 'The file is over 50 MiB. Use one monthly file at a time.';
        return;
      }
      status.textContent = 'Checking the file on this device…';
      try {
        const bytes = await source.arrayBuffer();
        if (id !== revision) return;
        const parsed = filterFile(new TextDecoder('utf-8', {fatal:true}).decode(bytes), snapshot);
        status.textContent = int(parsed.matches.length) + ' matches in ' + int(parsed.count) + ' rows read from your file. '
          + 'A sample or partial export can differ from the count above.';
        if (!parsed.matches.length) return;
        const blob = new Blob(['[\n', parsed.matches.join(',\n'), '\n]\n'], {type:'application/json'});
        url = URL.createObjectURL(blob);
        save.href = url;
        save.download = 'dubai-sales-' + snapshot.first + '-' + snapshot.end + '.json';
        save.hidden = false;
      } catch (e) {
        if (id !== revision) return;
        status.textContent = e instanceof TypeError ? 'Choose a UTF-8 JSON or JSONL file.' : e.message;
      }
    });
    window.addEventListener('pagehide', forget);
    reset();
    get('load').hidden = true;
    panel.hidden = false;
  }
  async function start() {
    get('load').hidden = false;
    const {url, digest, rates} = JSON.parse(panel.dataset.dldFind);
    const res = await fetch(url + '?v=' + digest.slice(0, 12), {credentials:'omit'});
    if (!res.ok) invalid();
    const bytes = await res.arrayBuffer();
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    const actual = [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, '0')).join('');
    if (actual !== digest) invalid();
    const data = JSON.parse(new TextDecoder().decode(bytes));
    setup(build(data), rates);
  }
  start().catch(() => {
    panel.hidden = true;
    get('load').hidden = false;
    get('load').textContent = 'Could not verify the counts. Reload the page or use the monthly table below.';
  });
})();
