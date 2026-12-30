/* Local-only sales estimates. No API calls, saved data, credentials or run submission. */
(() => {
  'use strict';
  const int = value => value.toLocaleString('en-US');
  const usd = cents => '$' + (cents / 100).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  // ESTIMATE quotes the fee for paid rows. Apify needs the full $199 limit
  // whenever the run also delivers free rows, even if the fee rounds to $198.
  const capCents = 19900;
  const paidRows = micros => Math.floor((capCents - 100) * 10000 / micros);
  const cost = (rows, micros) => Math.ceil(Math.min(rows, paidRows(micros)) * micros / 10000);
  const runLimit = (rows, micros) => rows > paidRows(micros) ? capCents : cost(rows, micros);
  const displayLimit = cents => cents === capCents ? 'at most $199' : usd(cents);
  const defaultTimeout = 7200;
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
      return {name: label(m), input: quoteInput([m], group), rows, cents: rows === null ? null : runLimit(rows, price)};
    });
    const rows = custom ? null : jobs.reduce((sum, m) => sum + m.rows, 0);
    const partialDate = through === last.end && last.lastReadDubai ? last.end : null;
    return {price, group, jobs, rows, cents: custom ? null : runLimit(rows, price), input: quoteInput(selected, group), partialDate};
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
      return runLimit(rows, choice.price);
    }
    const whole = verify(q.job.rowsAtMost, q.job.costAtMostUsd);
    const line = paidRows(choice.price);
    const validCap = q.job.rowsAtMost > line
      ? q.runCapUsd === capCents / 100 && q.chargedRowsAtMost === line
      : q.runCapUsd === undefined && q.chargedRowsAtMost === undefined;
    if (!validCap || q.upperBoundRows !== q.job.rowsAtMost || q.maxChargeToSetUsd !== whole / 100
        || (q.upperBoundCostUsd !== undefined && q.upperBoundCostUsd !== q.job.costAtMostUsd)) {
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
    const previousLimit = Number.isFinite(q.maxChargeUsd) && q.maxChargeUsd >= 0 && q.maxChargeUsd < Math.max(whole, max) / 100
      ? q.maxChargeUsd : null;
    const mentionsCutoff = typeof archive?.note === 'string' && archive.toDate === input.toDate
      && archive.note.includes('after that read are not in it.');
    const partialDate = mentionsCutoff ? archive.toDate : choice.partialDate;
    const timeout = q.recommendedTimeoutSecs;
    const timeoutSecs = Number.isSafeInteger(timeout) && timeout > defaultTimeout && timeout <= 86400 ? timeout : null;
    // The Actor recommends 1.5 times its estimate, rounded up to ten minutes (minimum 30).
    const minutes = q.estimatedMinutes;
    return {day, whole, limits, sum, max, combined: max * limits.length, previousLimit, partialDate,
      defaultStoredRun: !!archive && stamp >= switchTime && Number.isSafeInteger(minutes) && minutes > 0 &&
        timeout === Math.max(1800, Math.ceil(minutes * 1.5 / 10) * 600) && timeout <= defaultTimeout,
      timeoutSecs, oldQuote: now - stamp > 86400000};
  }
  function budgetCents(text) {
    const value = text.trim();
    if (!value) return null;
    if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(value)) throw new Error('Enter your USD budget in numbers, with up to two decimal places.');
    const [dollars, cents = ''] = value.split('.');
    return Number(dollars) * 100 + Number(cents.padEnd(2, '0'));
  }
  // Keep the end date and fit consecutive calendar runs. The extra days
  // in a quote can overlap, so never divide the whole-range fee by months.
  function fitPeriod(choice, checked, limit) {
    const {jobs} = choice;
    const costs = checked ? checked.limits : jobs.map(job => job.cents);
    if (!Number.isSafeInteger(limit) || limit < 0 || !jobs.length || costs.length !== jobs.length ||
        costs.some(c => !Number.isSafeInteger(c) || c < 0)) return null;
    const total = costs.reduce((sum, c) => sum + c, 0);
    if (!Number.isSafeInteger(total)) return null;
    let first = jobs.length, cents = 0;
    while (first > 0 && costs[first - 1] <= limit - cents) cents += costs[--first];
    return {total, finalCost: costs.at(-1), first, cents,
      dates: first < jobs.length ? {fromDate: jobs[first].input.fromDate, toDate: choice.input.toDate} : null};
  }
  function fitsOnce(checked, limit) {
    return checked?.defaultStoredRun === true && !checked.oldQuote && Number.isSafeInteger(limit) &&
      checked.whole <= limit && checked.sum > limit && checked.limits.length > 1;
  }
  function compareRuns(whole, monthly) {
    if (whole === null || monthly <= whole) return '';
    // Below the cap, extra days and cent rounding can increase the sum of
    // monthly limits without changing what the same saved rows actually cost.
    if (whole < capCents) return 'Separate monthly limits add up to ' + usd(monthly) + '. ';
    return 'One run costs at most $199 and is cheaper than the ' + usd(monthly) + ' estimate for separate monthly runs. ';
  }
  // A free recheck only. Counts by business day can miss registrations at
  // month boundaries. Never use their sum to set a limit or issue a command.
  function extraQuoteStart(choice, checked, file, limit, offer) {
    if (!checked || checked.oldQuote || !offer?.dates || offer.first < 2 || !Number.isSafeInteger(limit)
        || !file?.registerCopy || file.exact !== false || file.estimatedRows !== null
        || !Array.isArray(file.months) || file.months.length !== choice.jobs.length
        || Date.parse(file.countedAt) < Date.parse('2027-01-01T00:00:00+04:00')
        || checked.sum <= checked.whole || checked.whole <= limit) return null;
    const index = offer.first - 1;
    const selected = file.months.slice(index);
    const start = choice.jobs[index].input.fromDate, end = choice.input.toDate;
    let roughRows = 0;
    for (const line of selected) {
      const n = line.gatewayDayCountRows;
      if (!Number.isSafeInteger(n) || n <= 0 || n > line.rows || !Number.isSafeInteger(n * choice.price)
          || line.gatewayDayCountCostUsd !== cost(n, choice.price) / 100) return null;
      roughRows += n;
    }
    if (!Number.isSafeInteger(roughRows * choice.price) || runLimit(roughRows, choice.price) > limit) return null;
    // Same approximate page time and padding as src/quote.ts. The new
    // ESTIMATE alone determines the actual spending limit and run time.
    const days = (Date.parse(end) - Date.parse(start)) / 86400000 + 1 + 4 + 7;
    const seconds = Math.ceil(roughRows / 2000) * (12.6 + 0.046 * days) + 15;
    if (!Number.isFinite(seconds) || seconds * 1.5 > defaultTimeout) return null;
    return {index, start, end};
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
    if (typeof module !== 'undefined') module.exports = {plan, endDates, readQuote, budgetCents, fitPeriod, fitsOnce, preview, lookupChoice, extraQuoteStart, compareRuns};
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
  function addQuoteCopy(pre) {
    const bar = document.createElement('div');
    bar.className = 'quote-copy';
    const button = make('button', 'Copy quote JSON');
    button.type = 'button';
    const feedback = make('span', '');
    feedback.setAttribute('role', 'status');
    bar.append(button, feedback);
    pre.after(bar);
    let generation = 0;
    button.addEventListener('click', async () => {
      const value = pre.textContent;
      const stamp = ++generation;
      const current = () => pre.isConnected && stamp === generation && pre.textContent === value;
      try {
        if (JSON.parse(value).estimateOnly !== true) throw Error();
      } catch {
        feedback.textContent = 'Could not verify a free quote. Reload the page before continuing.';
        return;
      }
      feedback.textContent = '';
      try {
        await navigator.clipboard.writeText(value);
        if (current()) feedback.textContent = 'Copied. Check the dates before starting.';
      } catch {
        if (!current()) return;
        feedback.textContent = 'Select the JSON above and copy it manually.';
        const selection = window.getSelection();
        if (!selection) return;
        const range = document.createRange();
        range.selectNodeContents(pre);
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent = 'JSON selected. Use your device’s Copy command.';
      }
    });
    return () => { generation++; feedback.textContent = ''; };
  }
  const resetCopy = addQuoteCopy(get('input').parentElement);
  document.querySelectorAll('table.quotes details.mini pre').forEach(addQuoteCopy);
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
  let quoteRecord;
  function clearOffer() {
    get('warning').hidden = get('alternative').hidden = get('shorten').hidden = true;
    get('insight').textContent = get('offer').textContent = '';
    get('shorten').onclick = null;
    get('recheck')?.remove();
  }
  function showBudget(amount) {
    const limit = Math.min(allowance(), amount ?? Infinity);
    const offer = fitPeriod(choice, checked, limit);
    const warning = get('warning'), insight = get('insight');
    if (!offer) {
      if (!checked && amount !== null) {
        insight.textContent = 'Get a free quote to check the budget for this last day.';
        warning.hidden = false;
      }
      return;
    }
    const source = checked ? 'Monthly limits in your quote' : 'Estimated costs for separate monthly runs';
    const bound = amount !== null && amount <= allowance() ? 'your budget' : 'the ' +
      tier.selectedOptions[0].textContent + ' plan limit for one billing cycle';
    const whole = checked ? checked.whole : choice.cents;
    if (whole <= limit && !fitsOnce(checked, limit)) {
      if (!checked && amount !== null) {
        insight.textContent = 'One run fits your budget at the counts shown. Check a free quote before ordering.';
        warning.hidden = false;
      }
      return;
    }
    const target = checked ? get('alternative') : warning;
    const lead = (whole > limit ? 'One run needs ' + usd(whole) : source + ' total ' + usd(offer.total)) +
      ', above ' + bound + ' of ' + usd(limit) + '. ';
    const description = checked ? get('offer') : insight;
    target.hidden = false;
    if (!offer.first) {
      description.textContent = lead + source + ' total ' + usd(offer.total) +
        '. Check a free quote for each month before ordering.';
      return;
    }
    if (fitsOnce(checked, limit)) {
      description.textContent = lead + 'You can keep ' + choice.input.fromDate + ' to ' + choice.input.toDate +
        ' in one run. The quoted limit for the whole period is ' + usd(checked.whole) +
        '. Check the dates, remaining balance and any previous downloads. For one paid export, use the full JSON above, set Maximum cost per run to ' +
        usd(checked.whole) + ' and allow 120 minutes. Saved tasks keep their own timeout. Change estimateOnly to false only when ready to pay. Skip the separate monthly runs for these dates.';
      return;
    }
    if (!offer.dates) {
      description.textContent = lead + 'Even the last month through ' + choice.input.toDate +
        ' needs ' + usd(offer.finalCost) + ' on this basis. Choose fewer days or a smaller group and get a free quote.';
      return;
    }
    const {fromDate, toDate} = offer.dates;
    description.textContent = lead + 'Keeping the last day, ' + fromDate + ' to ' + toDate +
      (checked ? ' has monthly limits of ' : ' has estimated fees of ') + usd(offer.cents) +
      '. Check a new free quote for the shorter period before paying.';
    const button = get('shorten');
    button.hidden = false;
    button.textContent = 'Change first month to ' + new Date(fromDate).toLocaleString('en-GB', {month:'long', timeZone:'UTC'});
    target.append(button);
    button.onclick = () => {
      first.value = String(Number(first.value) + offer.first);
      update();
      first.focus();
    };
    if (amount === null) return;
    const longer = extraQuoteStart(choice, checked, quoteRecord, limit, offer);
    if (!longer) return;
    const again = make('div', '');
    again.id = 'plan-recheck';
    const since = new Date(longer.start).toLocaleString('en-GB', {month:'long', timeZone:'UTC'});
    const leadText = 'Need ' + since + ' too? Monthly limits can overlap. A single run might cover ' +
      longer.start + ' to ' + longer.end + '. Check a new free quote for the actual limit and timeout.';
    const tryDates = make('button', 'Try dates from ' + since);
    tryDates.type = 'button';
    tryDates.className = 'btn';
    tryDates.onclick = () => {
      if (!again.isConnected) return;
      first.value = String(Number(first.value) + longer.index);
      update();
      first.focus();
    };
    again.append(make('p', leadText), tryDates);
    target.append(again);
  }
  function resetLimits() {
    clearOffer();
    quoteRecord = checked = null;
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
    get('cost').textContent = choice.cents === null ? 'See quote' : displayLimit(choice.cents);
    get('count').textContent = String(choice.jobs.length);
    const monthly = choice.jobs.reduce((sum, job) => sum + job.cents, 0);
    get('basis').textContent = compareRuns(choice.cents, monthly) + choice.input.fromDate + ' to ' + choice.input.toDate + ' · $' +
      (choice.price / 1000).toFixed(2) + ' per 1,000 paid rows. Estimates exclude subscription fees.' +
      (choice.cents === capCents ? '' : ' The quote may be higher because the register reads extra days.');
    if (choice.rows === null)
      get('basis').textContent += ' The planning count ends on ' + months[+last.value].end + '. Get a free quote for the dates you chose.';
    if (isoDate(Date.now() + 4 * 3600000) === choice.input.toDate)
      get('basis').textContent += ' Today in Dubai is still open. Later registrations can change the count and cost.';
    if (choice.partialDate)
      get('basis').textContent += ' The last day is partial. Only registrations available at the time of the final read are included.';
    if (choice.group === 'mortgages' || choice.group === 'all')
      get('basis').textContent += ' One portfolio mortgage can have several rows showing the same amount. Check the registration before adding values.';
    resetCopy();
    get('input').textContent = JSON.stringify(choice.input, null, 2);
    list(get('months'), choice, job => {
      const detail = document.createElement('details');
      detail.className = 'mini';
      const pre = make('pre', JSON.stringify(job.input, null, 2));
      detail.append(make('summary', 'Quote JSON'), pre);
      addQuoteCopy(pre);
      if (job.rows === null) return [make('span', 'See quote'), make('strong', '—'), detail];
      return [make('span', int(job.rows) + ' rows'), make('strong', displayLimit(job.cents)), detail];
    });
    compare();
  }
  function compare() {
    clearOffer();
    get('console').hidden = get('python').hidden = true;
    get('command').textContent = get('total').textContent = '';
    let amount;
    try { amount = budgetCents(budget.value); }
    catch (e) {
      get('insight').textContent = e.message;
      get('warning').hidden = false;
      if (checked) status.textContent = e.message;
      return;
    }
    if (!checked) {
      if (!file.files.length) showBudget(amount);
      return;
    }
    // Revalidate on edits, including a tab left open across Dubai New Year.
    try { checked = readQuote(quoteRecord, choice); }
    catch (e) { resetLimits(); status.textContent = e.message; return; }
    const {limits, sum, whole, day} = checked;
    let message = 'Quoted ' + day + ' UTC. ' + compareRuns(whole, sum) + 'Maximum cost per run for the full range is ' + usd(whole) + '. ';
    if (whole === capCents) message += 'The quote covers up to $198 in fees. The remaining rows are free. ';
    if (limits.length > 1) message += 'Monthly quotes can count the same days twice. You pay only for saved rows up to the cap in each run. ';
    if (checked.timeoutSecs) {
      message += 'For one run the quote recommends a timeout of ' + int(checked.timeoutSecs) + ' seconds' +
        (checked.timeoutSecs % 60 === 0 ? ' (' + int(checked.timeoutSecs / 60) + ' minutes)' : '') +
        '. Raise the timeout in run options. The JSON does not change it. ';
    }
    if (checked.oldQuote) {
      status.textContent = message + 'This quote is more than a day old. Get a new free quote to check your budget before starting paid runs.';
      return;
    }
    if (checked.partialDate)
      message += 'Partial day on ' + checked.partialDate + '. Transactions registered after the final read are missing. ';
    if (checked.previousLimit !== null) {
      const prior = checked.previousLimit.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 6});
      message += 'The quote run had a $' + prior + ' limit. Reusing it could prevent or interrupt an export. Set the limit for the export you choose. ';
    }
    if (amount !== null && whole <= Math.min(allowance(), amount))
      message += 'One run fits your budget. Check your remaining Apify allowance.';
    status.textContent = message;
    showBudget(amount);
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
    if (!record) { compare(); return; }
    if (record.size > 256 * 1024) { status.textContent = 'Choose the small ESTIMATE JSON file from your run.'; return; }
    try {
      const text = await record.text();
      if (current !== revision) return;
      quoteRecord = JSON.parse(text);
      checked = readQuote(quoteRecord, choice);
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
