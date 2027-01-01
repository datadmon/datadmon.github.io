/* Browse the checked aggregates on this page. No customer data or network requests. */
(() => {
  'use strict';
  const fmt = n => n == null ? '—' : n.toLocaleString('en-US');
  const pad = n => String(n).padStart(2, '0');
  const year = 2026;
  function total(item, column) {
    const values = item.months.map(a => a[column]).filter(v => v != null);
    return values.length ? values.reduce((a, b) => a + b, 0) : null;
  }
  function order(areas, key, month) {
    if (!Object.hasOwn(areas, key) || !Number.isInteger(month) || month < 0 || month > 12) return null;
    const item = areas[key];
    if (!item.units) return null;
    const rows = month ? item.units[month - 1] : item.units.reduce((a,b) => a+b, 0);
    const last = new Date(Date.UTC(year, month || 12, 0)).getUTCDate();
    const [cost, plan] = item.prices[month];
    return {rows, cost, plan, input: {
      fromDate: year + '-' + pad(month || 1) + '-01',
      toDate: year + '-' + pad(month || 12) + '-' + last,
      areas: [key], maxItems: 0, estimateOnly: true
    }};
  }
  function csv(key, item) {
    const safe = name => '"' + name.replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"','""') + '"';
    const data = ['month,rent_area,published_sales,estimated_flat_leases'];
    for (let i = 0; i < 12; i++) {
      data.push([year + '-' + pad(i+1),safe(key),...item.months[i]].join(','));
    }
    return data.join('\r\n') + '\r\n';
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = {total,order,csv};
    return;
  }
  const el = id => document.getElementById('dd-' + id);
  const {districts,dates} = JSON.parse(el('content').textContent);
  const sel = el('area');
  const period = el('period');
  let blob;
  function updateQuote() {
    const month = Number(period.value);
    el('link').href = '#area=' + encodeURIComponent(sel.value) + (month ? '&month=' + month : '');
    const q = order(districts, sel.value, month);
    el('order').hidden = !q;
    el('unclear').hidden = !!q;
    el('input').textContent = q ? JSON.stringify(q.input,null,2) : '';
    const button = el('input').closest('.codebox')?.querySelector('.copy');
    if (button) button.textContent = 'Copy';
    if (!q) return;
    const scope = month ? dates[month-1] + ' 2026' : '2026';
    const rate = q.plan === 'any plan' ? 'at the list rate' : 'on ' + q.plan;
    el('price').textContent = q.rows ? fmt(q.rows) + ' unit rows in ' + scope + '. Estimated fee ' + q.cost + ' ' + rate + '.' :
      'No unit rows in the saved register for ' + scope + '. Try another month or confirm with a free quote.';
  }
  function draw() {
    const key = sel.value;
    const item = Object.hasOwn(districts, key) ? districts[key] : null;
    el('report').hidden = el('rent').hidden = el('link').hidden = !item;
    if (!item) {
      el('input').textContent = '';
      el('price').textContent = '';
      el('save').removeAttribute('href');
      if (blob) URL.revokeObjectURL(blob);
      blob = null;
      return;
    }
    el('heading').textContent = item.name + ' in 2026';
    el('place').textContent = key;
    el('aliases').textContent = item.labels.join(', ') || 'No matching published sales group.';
    el('sales').textContent = fmt(total(item,0));
    el('leases').textContent = fmt(total(item,1));
    el('caption').textContent = key + ' · published groups';
    const rows = el('months');
    item.months.forEach((pair, index) => {
      const cells = rows.rows[index].cells;
      cells[1].textContent = fmt(pair[0]);
      cells[2].textContent = fmt(pair[1]);
    });
    if (blob) URL.revokeObjectURL(blob);
    blob = URL.createObjectURL(new Blob([csv(key,item)], {type:'text/csv;charset=utf-8'}));
    el('save').href = blob;
    el('save').download = 'dubai-' + key.toLowerCase().replace(/[^a-z0-9]+/g,'-') + '-counts-2026.csv';
    el('save').hidden = false;
    updateQuote();
  }
  function follow() {
    if (!location.hash.startsWith('#area=')) return;
    const query = new URLSearchParams(location.hash.slice(1));
    const wanted = query.get('area');
    const month = query.get('month') ?? '0';
    const valid = query.getAll('area').length === 1 && query.getAll('month').length <= 1 &&
      Object.hasOwn(districts,wanted) && /^(?:[0-9]|1[0-2])$/.test(month);
    sel.value = valid ? wanted : '';
    period.value = valid ? month : '0';
    el('notice').hidden = valid;
    draw();
    document.getElementById('district').scrollIntoView({block:'start'});
  }
  sel.disabled = false;
  el('period-label').hidden = false;
  sel.addEventListener('change', () => {
    el('notice').hidden = true;
    draw();
    if (location.hash.startsWith('#area=')) history.replaceState(null,'',el('link').hash);
  });
  period.addEventListener('change', () => {
    updateQuote();
    if (location.hash.startsWith('#area=')) history.replaceState(null,'',el('link').hash);
  });
  window.addEventListener('hashchange', follow);
  if (location.hash.startsWith('#area=')) follow();
  else draw();
})();
