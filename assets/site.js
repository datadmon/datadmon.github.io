/* Daemon Data: tabs, source filter, chart read-out, cost field, copy buttons, video on click. No tracking, no storage. */
(() => {
  'use strict';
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
    let chosen = 'all';
    const update = () => {
      const words = field.value.toLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const item of items) {
        const fits = words.every((w) => item.dataset.words.includes(w)) && (chosen === 'all' || item.closest('section').dataset.cat === chosen);
        item.hidden = !fits;
        count += fits;
      }
      for (const group of all('section[data-cat]', box)) group.hidden = !all('li:not([hidden])', group).length;
      box.querySelector('.count').textContent = words.length || chosen !== 'all' ? `${count} of ${items.length} sources` : '';
      box.querySelector('.nothing').hidden = count > 0;
    };
    const choose = (key) => { chosen = key; chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.cat === key)); update(); };
    box.querySelector('.finder').hidden = false;
    field.addEventListener('input', update);
    chips.forEach((chip) => chip.addEventListener('click', () => choose(chip.dataset.cat)));
    const wanted = location.hash.slice(1);
    if (chips.some((c) => c.dataset.cat === wanted)) choose(wanted);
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

  const dollars = (n) => '$' + (n >= 20 || (n >= 1 && Math.abs(n - Math.round(n)) < 0.005) ? Math.round(n).toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: n < 0.1 ? 4 : 2 }));
  for (const box of all('[data-price]')) {
    const field = box.querySelector('input'); const out = box.querySelector('output');
    const update = () => {
      const rows = Math.max(0, Math.floor(Number(field.value) || 0));
      out.textContent = '';
      // The smallest Apify plan that can pay it: Free stops at $5 a month, Starter at $100, Scale at $1,000, Business at $5,000.
      const at = (share) => rows * Number(box.dataset.price) * share + (rows ? Number(box.dataset.start) : 0);
      const scale = Number(box.dataset.scale) || 1; const business = Number(box.dataset.business) || 1;
      const [cost, plan] = at(1) <= 5 ? [at(1), ''] : at(1) <= 100 ? [at(1), ' on Apify Starter'] : at(scale) <= 1000 ? [at(scale), ' on Apify Scale'] : [at(business), ' on Apify Business'];
      const sum = document.createElement('b'); sum.textContent = dollars(cost);
      out.append('costs ', sum, plan);
    };
    box.hidden = false; field.addEventListener('input', update); update();
  }

  if (navigator.clipboard) for (const pre of all('pre')) {
    if (pre.closest('.mini')) continue;
    const box = document.createElement('div'); box.className = 'codebox';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'copy'; button.textContent = 'Copy';
    pre.replaceWith(box); box.append(pre, button);
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent = 'Copied'; setTimeout(() => { button.textContent = 'Copy'; }, 1600);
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

  const open = () => { const box = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (box && box.tagName === 'DETAILS') box.open = true; };
  addEventListener('hashchange', open); open();
})();
