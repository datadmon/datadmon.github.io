/* Local-only sales estimates. No API calls, saved data, credentials or run submission. */
(() => {
  'use strict';
  const int = value => value.toLocaleString('en-US');
  const usd = cents => '$' + (cents / 100).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const cost = (rows, micros) => Math.ceil(rows * micros / 10000);
  const label = month => month.start.slice(0, 7);
  const range = months => ({fromDate: months[0].start, toDate: months[months.length - 1].end});
  const sameDates = (input, dates) => input?.fromDate === dates.fromDate && input?.toDate === dates.toDate;
  function quoteInput(months, group) {
    const input = {...range(months), maxItems: 0, estimateOnly: true};
    if (group === 'offplan' || group === 'ready') {
      input.transactionGroup = 'sales';
      input.offPlan = group;
    } else if (group !== 'all') input.transactionGroup = group;
    return input;
  }
  // The same UTC cutoff as the archive client. A quote can extend beyond the
  // counts on this page, but only the quoted dates can be used in a plan.
  const isoDate = clock => new Date(clock).toISOString().slice(0, 10);
  function endDates(month, now) {
    const prefix = label(month);
    const [year, number] = prefix.split('-').map(Number);
    const count = new Date(Date.UTC(year, number, 0)).getUTCDate();
    const today = now === undefined ? null : isoDate(now);
    return Array.from({length: count}, (_, i) => prefix + '-' + String(i + 1).padStart(2, '0'))
      .filter(d => !today || d <= today);
  }
  function plan(months, group, price, through = months.at(-1).end, snapshot = null) {
    const last = months.at(-1);
    if (through !== last.end && !endDates(last).includes(through))
      throw new Error('Choose a valid day in the last month.');
    // A packed register may end earlier in this month than the local monthly totals.
    const packed = snapshot?.end === through && through < last.end && ['sales','offplan','ready'].includes(group)
      && Number.isSafeInteger(snapshot[group]) && snapshot[group] >= 0 && snapshot[group] <= last[group];
    const custom = through !== last.end && !packed;
    const selected = months.slice();
    if (packed) selected[selected.length - 1] = {...last, end: through, [group]: snapshot[group]};
    else if (custom) selected[selected.length - 1] = {...last, end: through};
    const jobs = selected.map((m, i) => {
      const rows = custom && i === selected.length - 1 ? null : m[group];
      return {name: label(m), input: quoteInput([m], group), rows, cents: rows === null ? null : cost(rows, price)};
    });
    const rows = custom ? null : jobs.reduce((sum, m) => sum + m.rows, 0);
    const partialDate = through === last.end && last.lastReadDubai ? last.end : null;
    return {price, group, jobs, rows, cents: custom ? null : cost(rows, price), input: quoteInput(selected, group), partialDate};
  }
  function readQuote(q, choice, now = Date.now()) {
    // Accept only the requested unfiltered (or group-filtered) job. Do not use
    // readyInput from a file to create a paid command or infer missing month costs.
    const ready = q?.readyInput;
    const input = choice.input;
    const archive = q?.registerCopy;
    if (archive != null) {
      const date = v => typeof v === 'string' && /^2026-\d\d-\d\d$/.test(v)
        && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v;
      if (!date(archive.fromDate) || !date(archive.toDate) || archive.fromDate > archive.toDate)
        throw new Error('The stored dates in this quote are invalid. Get a new quote.');
      if (archive.fromDate > input.fromDate || archive.toDate < input.toDate)
        throw new Error('This run can read the 2026 register from ' + archive.fromDate + ' to ' + archive.toDate +
          '. Choose dates inside that range, including Last day, and get a new quote before ordering.');
    }
    if (q?.job?.maxItems > 0) {
      throw new Error('Your quote has a row cap. For full months, request a free quote with maxItems set to 0. Keep estimateOnly set to true.');
    }
    if (q?.dateRange?.fromDate === input.fromDate && q.dateRange.toDate !== input.toDate
        && endDates({start: input.toDate}, now).includes(q.dateRange.toDate)) {
      throw new Error('For a matching selection, set Last day to ' + q.dateRange.toDate + ' and choose the file again. Check the dates before ordering.');
    }
    const defaults = {transactionGroup: 'all', offPlan: 'all', freehold: 'all', propertyType: 'all',
      usage: 'all', dateFilter: 'transactionDate', onlyNew: false, includeArabic: false};
    const expected = {...defaults, ...input, estimateOnly: false};
    const harmless = ['daysBack', 'stateName', 'sort', 'proxyConfiguration'];
    if (q?.available !== true || q.dateFilter !== 'transactionDate' || !sameDates(q.dateRange, input)
        || !ready || q.job?.maxItems !== 0 || q.futureDays !== 0 || q.datesBeforeServedYear
        || q.inputNotes?.length || q.onlyNewReductionUnknown || q.usageNotCounted
        || Object.keys(ready).some(k => !Object.hasOwn(expected, k) && !harmless.includes(k))
        || Object.entries(expected).some(([k, value]) => (Object.hasOwn(ready, k) ? ready[k] : defaults[k]) !== value)) {
      throw new Error('Choose a complete transaction-date ESTIMATE matching the months and filters above. Requote if the input changed.');
    }
    if (q.unitPriceUsd !== choice.price / 1000000) {
      throw new Error('The quoted rate differs from this plan. Check your plan and request a fresh quote.');
    }
    const stamp = Date.parse(q.countedAt);
    if (!Number.isFinite(stamp) || stamp > now + 60000) throw new Error('Cannot verify when this quote was made.');
    const switchTime = Date.parse('2027-01-01T00:00:00+04:00');
    if (stamp < switchTime && now >= switchTime)
      throw new Error('This quote predates the Dubai year change. Get a fresh quote to check the dates available in the 2026 copy.');
    const day = new Date(stamp).toISOString().slice(0, 10);
    function verify(rows, dollars) {
      if (!Number.isSafeInteger(rows) || rows < 1 || !Number.isSafeInteger(rows * choice.price)
          || dollars !== cost(rows, choice.price) / 100) {
        throw new Error('A count or price is missing or inconsistent. Use a fresh quote for each month before placing an order.');
      }
      return cost(rows, choice.price);
    }
    const whole = verify(q.job.rowsAtMost, q.job.costAtMostUsd);
    if (q.upperBoundRows !== q.job.rowsAtMost || q.maxChargeToSetUsd !== whole / 100
        || (q.upperBoundCostUsd !== undefined && q.upperBoundCostUsd !== whole / 100)) {
      throw new Error('The quote totals disagree. Recheck the ESTIMATE on Apify.');
    }
    let limits = [whole];
    if (choice.jobs.length > 1) {
      if (!Array.isArray(q.months) || q.months.length !== choice.jobs.length) {
        throw new Error('The quote has no complete monthly breakdown. Request a separate quote for each month.');
      }
      limits = choice.jobs.map((job, i) => {
        const line = q.months[i];
        if (!sameDates(line, job.input) || line.month !== job.name) {
          throw new Error('The quoted month dates do not match this selection. Use a new quote.');
        }
        return verify(line.rows, line.costUsd);
      });
      const lines = q.months.reduce((a, m) => a + m.rows, 0);
      if (!Number.isSafeInteger(lines) || lines < q.upperBoundRows || q.months.some(m => m.rows > q.upperBoundRows)) {
        throw new Error('The monthly counts disagree with the range. Refresh the quote or check each month separately.');
      }
    }
    const sum = limits.reduce((a, b) => a + b, 0);
    const max = Math.max(...limits);
    if (!Number.isSafeInteger(max * limits.length)) throw new Error('The quote exceeds the supported range.');
    const previousLimit = Number.isFinite(q.maxChargeUsd) && q.maxChargeUsd >= 0 && q.maxChargeUsd < max / 100
      ? q.maxChargeUsd : null;
    const mentionsCutoff = typeof archive?.note === 'string' && archive.toDate === input.toDate
      && archive.note.includes('after that read are not in it.');
    const partialDate = mentionsCutoff ? archive.toDate : choice.partialDate;
    const timeout = q.recommendedTimeoutSecs;
    const timeoutSecs = Number.isSafeInteger(timeout) && timeout > 1800 && timeout <= 86400 ? timeout : null;
    return {day, whole, limits, sum, max, combined: max * limits.length, previousLimit, partialDate,
      timeoutSecs, oldQuote: now - stamp > 86400000};
  }
  function budgetCents(text) {
    const value = text.trim();
    if (!value) return null;
    if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(value)) throw new Error('Enter your USD budget in numbers, with up to two decimal places.');
    const [dollars, cents = ''] = value.split('.');
    return Number(dollars) * 100 + Number(cents.padEnd(2, '0'));
  }
  function preview(choice, checked, budget) {
    if (!['all', 'sales', 'mortgages', 'gifts', 'offplan', 'ready'].includes(choice.group)
        || (budget !== null && checked.sum > budget)) return '';
    const selection = choice.group === 'all' ? '' : choice.group === 'sales' ? ' --sales' : ' --group ' + choice.group;
    const {fromDate, toDate} = choice.input;
    const caps = choice.jobs.map((job, i) => job.input.toDate + '=' + (checked.limits[i] / 100).toFixed(2));
    return 'python dubai_2026_archive.py --plan --from-month ' + Number(fromDate.slice(5, 7)) +
      ' --through ' + toDate + selection +
      ' --max-usd-total ' + (checked.sum / 100).toFixed(2) + ' --month-caps ' + caps.join(' ');
  }
  // Receives only the visible citywide filters from the area lookup, never a place or a file.
  function lookupChoice(query, months, now) {
    const entries = new URLSearchParams(query).getAll('sales');
    if (entries.length === 0) return null;
    const parts = entries[0].split('~'), [stage, from, through, tier] = parts;
    const first = months.findIndex(m => m.start === from);
    const last = months.findIndex(m => through >= m.start && through <= m.end);
    if (entries.length !== 1 || parts.length !== 4 || !['sales', 'ready', 'offplan'].includes(stage)
        || !['starter','free','scale','business'].includes(tier) || first < 0 || last < first
        || !endDates(months[last], now).includes(through)) throw Error('Unrecognized period or sales filter.');
    return {first, last, stage, through, tier};
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = {plan, endDates, readQuote, budgetCents, preview, lookupChoice};
    return;
  }
  const panel = document.querySelector('[data-sales-plan]');
  if (!panel) return;
  const {months, prices, snapshot} = JSON.parse(panel.dataset.salesPlan);
  const get = id => document.getElementById('plan-' + id);
  const first = get('first'), last = get('last'), group = get('group'), tier = get('tier');
  const end = get('end');
  const allowance = () => Number(tier.selectedOptions[0].dataset.limit);
  const file = get('file'), status = get('status'), budget = get('budget');
  const make = (tag, value) => {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  };
  const list = (node, choice, render) => {
    node.replaceChildren(...choice.jobs.map((job, i) => {
      const line = document.createElement('div');
      line.append(make('span', job.name), ...render(job, i));
      return line;
    }));
  };
  const lastComplete = months.findLastIndex(m => !m.lastReadDubai && new Date(m.end + 'T00:00:00Z').getUTCMonth()
    !== new Date(Date.parse(m.end + 'T00:00:00Z') + 86400000).getUTCMonth());
  first.value = last.value = String(Math.max(0, lastComplete));
  let choice, checked, revision = 0;
  function selectLastDay(m) {
    const dates = endDates(m, Date.now());
    const previous = end.value;
    const month = new Date(m.start).toLocaleString('en-GB', {month:'short', timeZone:'UTC'});
    end.replaceChildren(...dates.map(date => {
      const counted = date === m.end || (snapshot?.end === date && ['sales','ready','offplan'].includes(group.value));
      const option = make('option', Number(date.slice(-2)) + ' ' + month + (counted ? ' (counted)' : ''));
      option.value = date;
      return option;
    }));
    end.value = dates.includes(previous) ? previous : dates.includes(m.end) ? m.end : dates.at(-1);
  }
  function resetLimits() {
    checked = null;
    get('limits').hidden = get('console').hidden = get('python').hidden = true;
    get('breakdown').replaceChildren();
    get('command').textContent = get('total').textContent = status.textContent = '';
  }
  function update() {
    revision++;
    file.value = '';
    resetLimits();
    if (Number(first.value) > Number(last.value)) {
      if (this === last) first.value = last.value;
      else last.value = first.value;
    }
    selectLastDay(months[+last.value]);
    choice = plan(months.slice(+first.value, +last.value + 1), group.value, prices[tier.selectedOptions[0].dataset.rate], end.value, snapshot);
    get('rows').textContent = choice.rows === null ? 'See quote' : int(choice.rows);
    get('cost').textContent = choice.cents === null ? 'See quote' : usd(choice.cents);
    get('count').textContent = String(choice.jobs.length);
    get('basis').textContent = choice.input.fromDate + ' to ' + choice.input.toDate + ' · $' +
      (choice.price / 1000).toFixed(2) + ' per 1,000 rows. Rounded up to cents. Excludes subscription fees. The quote may be higher because the register reads extra days around each month.';
    if (choice.rows === null)
      get('basis').textContent += ' The planning count ends on ' + months[+last.value].end + '. Get a free quote for the dates you chose.';
    if (isoDate(Date.now() + 4 * 3600000) === choice.input.toDate)
      get('basis').textContent += ' Today in Dubai is still open. Later registrations can change the count and cost.';
    if (choice.partialDate)
      get('basis').textContent += ' The last day is partial. Only registrations available at the time of the final read are included.';
    if (choice.group === 'mortgages' || choice.group === 'all')
      get('basis').textContent += ' One portfolio mortgage can have several rows showing the same amount. Check the registration before adding values.';
    const warning = get('warning');
    warning.hidden = choice.cents === null || choice.cents <= allowance();
    warning.textContent = warning.hidden ? '' : 'This estimate exceeds the ' + tier.selectedOptions[0].textContent +
      ' monthly limit of ' + usd(allowance()) + '. Try fewer months or a smaller group. The quote is still free.';
    get('input').textContent = JSON.stringify(choice.input, null, 2);
    list(get('months'), choice, job => {
      const detail = document.createElement('details');
      detail.append(make('summary', 'Quote JSON'), make('pre', JSON.stringify(job.input, null, 2)));
      if (job.rows === null) return [make('span', 'See quote'), make('strong', '—'), detail];
      return [make('span', int(job.rows) + ' rows'), make('strong', usd(job.cents)), detail];
    });
  }
  function compare() {
    if (!checked) return;
    get('console').hidden = get('python').hidden = true;
    get('command').textContent = get('total').textContent = '';
    let amount;
    try { amount = budgetCents(budget.value); }
    catch (e) { status.textContent = e.message; return; }
    const {limits, sum, whole, day} = checked;
    let message = 'Quoted ' + day + ' UTC. The range limit is ' + usd(whole) + '. ';
    if (limits.length > 1) message += 'Individual monthly limits add up to ' + usd(sum) +
      '. The queries can overlap. A limit is a ceiling, and you pay for saved rows. ';
    if (checked.timeoutSecs) {
      message += 'For one run the quote recommends a timeout of ' + int(checked.timeoutSecs) + ' seconds' +
        (checked.timeoutSecs % 60 === 0 ? ' (' + int(checked.timeoutSecs / 60) + ' minutes)' : '') +
        '. The input does not set the timeout. At the 30-minute default, the Actor can refuse a long export before saving a row. Use one calendar month per run. ';
    }
    if (checked.oldQuote) message += 'This quote is more than a day old. Refresh it before starting paid runs. ';
    if (checked.partialDate)
      message += 'Partial day on ' + checked.partialDate + '. Transactions registered after the final read are missing. ';
    if (checked.previousLimit !== null) {
      const prior = checked.previousLimit.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 6});
      message += 'The quote run had a $' + prior + ' limit. Reusing it could prevent or interrupt an export. Check each monthly cap below. ';
    }
    if (amount !== null) {
      if (sum > amount) message += 'Monthly limits exceed your budget by ' + usd(sum - amount) + '. Select fewer months or a smaller group.';
      else message += 'The individual limits fit your budget. Check your remaining Apify allowance.';
    }
    status.textContent = message;
    if (sum > allowance()) {
      status.textContent += ' The monthly caps total ' + usd(sum) +
        ', more than the plan allows in one billing cycle. Quote a shorter period or a smaller group.';
    }
    const command = preview(choice, checked, Math.min(allowance(), amount ?? Infinity));
    if (command) {
      get('command').textContent = command;
      get('total').textContent = 'If every month needs a new run, that allows up to ' + usd(sum) +
        ' in total. Check the dates, current rate and account limits again before ordering.';
      get('console').hidden = get('python').hidden = false;
    }
  }
  file.addEventListener('change', async () => {
    const current = ++revision;
    resetLimits();
    const record = file.files[0];
    if (!record) return;
    if (record.size > 256 * 1024) { status.textContent = 'Choose the small ESTIMATE JSON file from your run.'; return; }
    try {
      const text = await record.text();
      if (current !== revision) return;
      checked = readQuote(JSON.parse(text), choice);
      list(get('breakdown'), choice, (_, i) => [make('strong', 'Limit ' + usd(checked.limits[i]))]);
      get('limits').hidden = false;
      compare();
    } catch (e) {
      if (current !== revision) return;
      resetLimits();
      status.textContent = e instanceof SyntaxError ? 'Select a valid ESTIMATE JSON file.' : e.message;
    }
  });
  budget.addEventListener('input', compare);
  for (const control of [group, tier, first, last, end]) control.addEventListener('change', update);
  let request;
  try { request = lookupChoice(location.search, months, Date.now()); }
  catch {
    const error = make('p', 'The requested dates or filters are unavailable. No selection was applied. ');
    const reset = make('a', 'Start a new plan');
    reset.href = '/dubai-property-data/#sales-planner';
    error.setAttribute('role', 'alert');
    error.append(reset);
    panel.before(error);
    return;
  }
  if (request) {
    first.value = String(request.first);
    last.value = String(request.last);
    group.value = request.stage;
    tier.value = request.tier;
    selectLastDay(months[request.last]);
    end.value = request.through;
    const note = make('p', 'These dates and filters cover all of Dubai. Filter the saved file by area or project after download.');
    note.className = 'small';
    panel.prepend(note);
    for (const el of [group, tier, first, last, end]) el.addEventListener('change', () => { note.hidden = true; });
  }
  update();
  panel.hidden = false;
})();
