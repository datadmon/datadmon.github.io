/* A Threads export never leaves this tab. Only selected codes, URLs, times and counts go in the input. */
(() => {
    'use strict';
    const counters = ['likes', 'replies', 'reposts', 'quotes'];
    const limit = 100;
    const maxBytes = 12000000;
    const integer = new Intl.NumberFormat('en-US');
    const format = n => n === null ? 'unknown' : integer.format(n);
    const money = micros => '$' + (micros / 1000000).toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    const postLink = /^https:\/\/(?:www\.)?threads\.(?:com|net)\/@([A-Za-z0-9_.]{1,30})\/post\/([A-Za-z0-9_-]{5,25})\/?$/i;

    function project(row, index) {
        const bad = msg => { throw new Error('Row ' + (index + 1) + '. ' + msg); };
        const parts = typeof row?.url === 'string' && postLink.exec(row.url);
        if (!parts || /[\s\u0000-\u001f]/.test(row.url) || parts[2] !== row.code ||
            /(^\.|\.\.|\.$)/.test(parts[1])) bad('Check the public post URL and its code.');
        const time = row.observedAt;
        if (typeof time !== 'string' || !/^[1-9]\d{3}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(time) ||
            !Number.isFinite(Date.parse(time)) || new Date(time).toISOString() !== time.slice(0, -1) + '.000Z' ||
            Date.parse(time) > Date.now()) bad('Use the original UTC observation time from your export.');
        const counts = counters.map(key => {
            const n = row[key];
            if (n !== null && (!Number.isSafeInteger(n) || n < 0 || n > 1e12)) {
                bad('Include ' + key + ' as a whole count or null. Use the full JSON export.');
            }
            return n;
        });
        const user = '@' + parts[1].toLowerCase();
        const url = 'https://www.threads.com/' + user + '/post/' + row.code;
        return {code: row.code, user, url, time, counts};
    }

    function parse(rows) {
        if (!Array.isArray(rows) || !rows.length || rows.length > 5000) {
            throw new Error('Use a JSON array with 1 to 5,000 exported posts. NEXT-INPUT can go straight into Apify.');
        }
        const latest = new Map();
        rows.forEach((source, i) => {
            const row = project(source, i);
            const old = latest.get(row.code);
            if (old && old.time === row.time &&
                (old.url !== row.url || old.counts.some((n, j) => n !== row.counts[j]))) {
                throw new Error('Row ' + (i + 1) + '. Conflicting observations of the same post at the same time. Check the export.');
            }
            if (!old || row.time > old.time) latest.set(row.code, row);
        });
        return [...latest.values()];
    }

    function order(rows) {
        return JSON.stringify({
            postUrls: rows.map(row => row.url),
            comparison: 'changes',
            maxPosts: rows.length,
            previous: {posts: rows.map(row => [row.code, row.time, ...row.counts])}
        }, null, 2);
    }

    function setup(box) {
        const control = key => box.querySelector('[data-th-' + key + ']');
        const price = Number(box.dataset.price);
        const demo = JSON.parse(box.querySelector('script[type="application/json"]').textContent);
        const list = control('list'), filter = control('filter'), file = control('file'), paste = control('paste');
        const output = control('output'), message = control('message'), feedback = control('error');
        let rows = [], visible = [], selected = new Set(), revision = 0;
        const views = new Map();

        function summarize() {
            const kept = rows.filter(r => selected.has(r.code));
            const n = kept.length;
            control('count').textContent = n + (n === 1 ? ' post selected' : ' posts selected');
            control('cost').textContent = 'At most ' + money(price * n);
            const limitHit = n >= limit;
            let remaining = 0;
            for (const row of visible) {
                const check = views.get(row.code).check;
                check.checked = selected.has(row.code);
                check.disabled = !check.checked && limitHit;
                if (!check.checked) remaining++;
            }
            control('select').disabled = remaining === 0 || remaining + n > limit;
            control('clear').disabled = !n;
            control('matches').textContent = visible.length + ' of ' + rows.length + ' shown. ' +
                (remaining + n > limit ? 'Narrow the list or select individual posts. The limit is 100.' :
                    'Filtering keeps your selection.');
            control('copy').disabled = control('save').disabled = !n;
            control('preview').hidden = !n;
            output.value = n ? order(kept) : '';
            message.textContent = '';
        }

        function show() {
            const q = filter.value.trim().toLowerCase();
            visible = rows.filter(row => row.user.includes(q) || row.code.toLowerCase().includes(q));
            const fragment = document.createDocumentFragment();
            for (const row of visible) fragment.append(views.get(row.code).label);
            list.replaceChildren(fragment);
            list.hidden = !visible.length;
            list.scrollTop = 0;
            summarize();
        }

        function element(parent, tag, text, cls) {
            const node = document.createElement(tag);
            if (cls) node.className = cls;
            if (text !== undefined) node.textContent = text;
            parent.append(node);
            return node;
        }

        function view(row, old) {
            const label = document.createElement('label');
            const check = element(label, 'input');
            check.type = 'checkbox';
            check.value = row.code;
            const ident = element(label, 'span', undefined, 'th-post');
            element(ident, 'b', row.user);
            element(ident, 'span', row.code);
            const details = element(label, 'span', undefined, 'th-stats');
            row.counts.forEach((n, i) => {
                const metric = element(details, 'span', undefined, 'th-metric');
                element(metric, 'span', counters[i]);
                element(metric, 'b', format(n));
                const prev = old?.counts[i];
                if (n !== null && prev != null && n !== prev) {
                    const delta = n - prev;
                    element(metric, 'em', (delta > 0 ? '+' : '') + format(delta));
                }
            });
            const when = row.time.slice(0, 10) + ' ' + row.time.slice(11, 19) + ' UTC';
            label.title = 'Last saved on ' + when;
            views.set(row.code, {label, check});
        }

        function replace(source, sample) {
            const clean = parse(source);
            const base = sample ? new Map(parse(demo.sample).map(row => [row.code, row])) : new Map();
            rows = clean;
            views.clear();
            for (const row of rows) view(row, base.get(row.code));
            selected = new Set(rows.length <= limit ? rows.map(r => r.code) : []);
            control('title').textContent = sample ? 'Try the eight sample posts' : 'Your exported posts';
            const duplicates = source.length - clean.length;
            control('note').textContent = sample ?
                'The sample uses the latest saved counts. Signed differences show what changed in the second check.' :
                source.length + ' rows loaded. ' + duplicates + ' repeated rows removed. ' +
                (rows.length > limit ? 'Choose up to 100 posts.' : 'All distinct posts selected initially.');
            control('reset').hidden = sample;
            feedback.textContent = filter.value = paste.value = file.value = '';
            control('import').open = control('preview').open = false;
            box.querySelector('.th-content').hidden = false;
            show();
        }

        function invalidate() {
            revision++;
            views.clear();
            selected.clear();
            rows = visible = [];
            list.replaceChildren();
            filter.value = output.value = message.textContent = feedback.textContent = '';
            box.querySelector('.th-content').hidden = true;
            control('reset').hidden = false;
            control('title').textContent = 'Load your exported posts';
            return revision;
        }

        function read(text) {
            try {
                if (new Blob([text]).size > maxBytes) throw new Error('Use an export up to 12 MB.');
                replace(JSON.parse(text.replace(/^\uFEFF/, '')), false);
                filter.focus();
            } catch (error) {
                feedback.textContent = error instanceof SyntaxError ? 'Check the JSON. Paste the entire array, including the square brackets.' : error.message;
            }
        }

        paste.addEventListener('input', () => { invalidate(); file.value = ''; });
        control('read').addEventListener('click', () => { invalidate(); read(paste.value); });
        file.addEventListener('change', async () => {
            const current = file.files[0];
            if (!current) return;
            const request = invalidate();
            paste.value = file.value = '';
            if (current.size > maxBytes) { feedback.textContent = 'Choose a file up to 12 MB.'; return; }
            try {
                const text = await current.text();
                if (request === revision) read(text);
            } catch {
                if (request === revision) feedback.textContent = 'Cannot read the file. Paste the JSON instead.';
            }
        });
        control('reset').addEventListener('click', () => {
            revision++;
            replace([...demo.sample, ...demo.changed], true);
            filter.focus();
        });
        filter.addEventListener('input', show);
        list.addEventListener('change', event => {
            const check = event.target;
            if (check.type !== 'checkbox') return;
            if (!check.checked) selected.delete(check.value);
            else if (selected.size < limit) selected.add(check.value);
            summarize();
        });
        control('select').addEventListener('click', () => {
            if (control('select').disabled) return;
            for (const row of visible) selected.add(row.code);
            summarize();
        });
        control('clear').addEventListener('click', () => { selected.clear(); summarize(); });
        control('copy').addEventListener('click', async () => {
            const text = output.value;
            if (!text) return;
            try {
                await navigator.clipboard.writeText(text);
                if (text === output.value) message.textContent = 'Input copied. Paste it into the JSON editor on Apify.';
            } catch {
                if (text !== output.value) return;
                control('preview').open = true;
                output.focus();
                output.select();
                message.textContent = 'Copy the selected input below.';
            }
        });
        control('save').addEventListener('click', () => {
            if (!output.value) return;
            const link = document.createElement('a');
            link.href = URL.createObjectURL(new Blob([output.value + '\n'], {type: 'application/json'}));
            link.download = 'threads-comparison.json';
            link.click();
            setTimeout(() => URL.revokeObjectURL(link.href), 1000);
        });
        replace([...demo.sample, ...demo.changed], true);
        box.hidden = false;
    }

    for (const box of document.querySelectorAll('[data-threads]')) setup(box);
})();
