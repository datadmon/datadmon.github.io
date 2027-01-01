/* Daemon Data: tabs, source filter, chart read-out, cost field, copy buttons, video on click. No tracking, no storage. */
(() => {
  'use strict';
  // Plan limits apply across a billing cycle. Calculate the fee for one run
  // using one start unit and the price of each billed block, in microdollars.
  const plans = [
    ['Free', 0, 5], ['Starter', 0, 100], ['Scale', 1, 1000], ['Business', 2, 5000]
  ];
  function eventCost(rates, rows, selected = '') {
    if (!Number.isSafeInteger(rows) || rows < 0) return null;
    const count = Math.ceil(rows / rates.block);
    for (const [name, tier, limit] of plans) {
      if (selected && selected !== name) continue;
      // Dubai charges whole events only up to one dollar below the advertised
      // maximum. Use the full limit for a run that delivers any free rows.
      const runLimit = rates.maxRunUsd * 1000000;
      const paid = rates.maxRunUsd ? Math.min(count, Math.floor((runLimit - 1000000) / rates.unit[tier])) : count;
      const fees = paid * rates.unit[tier] + rates.start[tier];
      if (!Number.isSafeInteger(fees)) return null;
      const cap = paid < count ? runLimit : Math.ceil(fees / 10000) * 10000;
      const over = cap > limit * 1000000;
      if (selected || !over || name === 'Business') {
        return {name, fees, cap, over, freeRows: count - paid};
      }
    }
    return null;
  }
  const dollars = (micros) => '$' + (micros / 1000000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 6});
  // Search the public labels, aliases and fields. Ignore spacing in names such as Viva Real.
  function wordsOf(text) {
    return text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'')
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/ +/).filter(Boolean);
  }
  function searchKey(text) { return wordsOf(text).join(''); }
  function matches(key, words) {
    return words.every(word => key.includes(word) ||
      (word.length>4 && word.endsWith('s') && key.includes(word.slice(0,-1))));
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = {eventCost, dollars, searchKey, wordsOf, matches};
    return;
  }
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  document.documentElement.classList.add('js');

  for (const box of all('[data-tabs]')) {
    const tabs = all('[role=tab]', box);
    const show = (index, focus) => tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', on);
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) { tab.focus(); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    });
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => show(i));
      tab.addEventListener('keydown', (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (step) { event.preventDefault(); show((i + step + tabs.length) % tabs.length, true); }
        if (event.key === 'Home') { event.preventDefault(); show(0, true); }
        if (event.key === 'End') { event.preventDefault(); show(tabs.length - 1, true); }
      });
    });
    show(0);
  }

  for (const box of all('[data-directory]')) {
    const field = box.querySelector('input');
    const chips = all('.chips button', box);
    const items = all('li[data-words]', box);
    const keys = new Map(items.map(item => [item, searchKey(item.dataset.words)]));
    let chosen = 'all';
    const update = () => {
      const words = wordsOf(field.value);
      let count = 0;
      for (const item of items) {
        const fits = matches(keys.get(item), words) && (chosen === 'all' || item.closest('section').dataset.cat === chosen);
        item.hidden = !fits;
        count += fits;
      }
      for (const group of all('section[data-cat]', box)) group.hidden = !all('li:not([hidden])', group).length;
      box.querySelector('.count').textContent = words.length || chosen !== 'all' ? `${count} of ${items.length} sources` : '';
      box.querySelector('.nothing').hidden = count > 0;
    };
    const choose = (key) => { chosen = key; chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.cat === key)); update(); };
    box.querySelector('.finder').hidden = false;
    box.querySelector('.reset-search')?.addEventListener('click', () => {
      field.value=''; choose('all'); field.focus();
    });
    field.addEventListener('input', update);
    chips.forEach((chip) => chip.addEventListener('click', () => choose(chip.dataset.cat)));
    const wanted = location.hash.slice(1);
    choose(chips.some((c) => c.dataset.cat === wanted) ? wanted : 'all');
  }

  for (const chart of all('[data-chart]')) {
    const { labels, series, low, high } = JSON.parse(chart.dataset.chart);
    const plot = chart.querySelector('.plot');
    const cross = document.createElement('div'); cross.className = 'cross'; cross.hidden = true;
    const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true;
    for (const s of series) { const dot = document.createElement('i'); dot.className = s.key; cross.append(dot); }
    plot.append(cross, tip);
    const at = (i) => {
      cross.hidden = tip.hidden = false;
      const x = (100 * i) / (labels.length - 1);
      cross.style.left = `${x}%`;
      tip.textContent = '';
      const month = document.createElement('b'); month.textContent = /^\d{4}$/.test(labels[i]) ? labels[i] : `${labels[i]} 2026`; tip.append(month);
      series.forEach((s, n) => {
        cross.children[n].style.top = `${(100 * (high - s.values[i])) / (high - low)}%`;
        const row = document.createElement('div'); row.textContent = `${s.name} ${s.values[i].toFixed(1)}`; tip.append(row);
      });
      tip.style.left = x > 50 ? 'auto' : `calc(${x}% + 14px)`;
      tip.style.right = x > 50 ? `calc(${100 - x}% + 14px)` : 'auto';
    };
    const move = (event) => {
      const box = plot.getBoundingClientRect();
      at(Math.max(0, Math.min(labels.length - 1, Math.round(((event.clientX - box.left) / box.width) * (labels.length - 1)))));
    };
    plot.addEventListener('pointermove', move);
    plot.addEventListener('pointerdown', move);
    plot.addEventListener('pointerleave', () => { cross.hidden = tip.hidden = true; });
  }

  for (const box of all('[data-event-cost]')) {
    const field = box.querySelector('input'); const out = box.querySelector('output');
    const rates = JSON.parse(box.dataset.eventCost);
    const label = document.createElement('label'); label.textContent = 'Apify plan';
    const plan = document.createElement('select');
    plan.add(new Option('Smallest that fits', ''));
    for (const [name] of plans) plan.add(new Option(name, name));
    label.append(plan); out.before(label);
    const update = () => {
      out.textContent = '';
      const result = eventCost(rates, field.valueAsNumber, plan.value);
      if (!result) { out.textContent = 'Enter a whole number of zero or more within range.'; return; }
      const sum = document.createElement('b'); sum.textContent = dollars(result.fees);
      out.append(sum, ' in event fees on ', result.name, '.');
      if (result.freeRows) out.append(' ', result.freeRows.toLocaleString('en-US'), ' rows are free in this run.');
      if (result.over) out.append(' Above this plan’s monthly ceiling.');
      else if (result.freeRows) out.append(' Set Maximum cost per run to $', String(rates.maxRunUsd), '.');
      else if (result.cap !== result.fees) out.append(' Allow ', dollars(result.cap), ' for these events.');
    };
    box.hidden = false; field.addEventListener('input', update); plan.addEventListener('change', update); update();
  }

  for (const history of all('[data-nse-history]')) {
    const input = history.querySelector('pre[data-nse-input]');
    const code = input.querySelector('code');
    const base = JSON.parse(code.textContent);
    const windows = [{fromDate:base.fromDate, toDate:base.toDate}];
    const label = document.createElement('label');
    label.textContent = 'Dates for a free announcement count';
    const select = document.createElement('select');
    select.add(new Option('1 Jan – 25 Dec 2026', '0'));
    for (const row of all('tr[data-start][data-end]', history)) {
      const index = windows.push({fromDate:row.dataset.start, toDate:row.dataset.end}) - 1;
      select.add(new Option(row.cells[0].textContent + ' 2026 · ' + row.cells[1].textContent + ' rows', String(index)));
    }
    label.append(select); input.before(label);
    select.addEventListener('change', () => {
      code.textContent = JSON.stringify({...base, ...windows[select.selectedIndex]}, null, 2);
      const copy = input.parentElement.querySelector('.copy');
      if (copy) copy.textContent = 'Copy';
    });
  }

  if (navigator.clipboard) for (const pre of all('pre')) {
    if (pre.closest('.mini')) continue;
    const pt = !!pre.closest('[lang="pt-BR"]');
    const label = pt ? 'Copiar' : 'Copy';
    const box = document.createElement('div'); box.className = 'codebox';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'copy'; button.textContent = label;
    pre.replaceWith(box); box.append(pre, button);
    button.addEventListener('click', async () => {
      const value = pre.textContent;
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = pre.textContent === value ? (pt ? 'Copiado' : 'Copied') : (pt ? 'Repetir' : 'Copy again');
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selected = window.getSelection();
        selected.removeAllRanges();
        selected.addRange(range);
        button.textContent = pt ? 'Selecionado' : 'Selected';
      }
      setTimeout(() => { button.textContent = label; }, 1800);
    });
  }

  for (const link of all('[data-video]')) link.addEventListener('click', (event) => {
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`;
    frame.title = link.dataset.title; frame.allow = 'autoplay; encrypted-media; picture-in-picture'; frame.allowFullscreen = true;
    const box = document.createElement('div'); box.className = 'video'; box.append(frame);
    link.replaceWith(box); frame.focus();
  });

  const open = () => {
    if (location.hash.length < 2) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const box = document.getElementById(id);
    if (box && box.tagName === 'DETAILS') box.open = true;
  };
  addEventListener('hashchange', open); open();
})();
