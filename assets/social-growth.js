/* Two user-chosen local files. This tool makes no requests and keeps no persistent copy. */
(function () {
    'use strict';
    const specs = {
        'tiktok-video': ['TikTok videos', 'id', 'scrapedAt', ['plays','likes','comments','shares','saves']],
        'tiktok-profile': ['TikTok profiles', 'profileId', 'scrapedAt', ['followers','totalLikes','videoCount']],
        'instagram-profile': ['Instagram profiles', 'id', 'scrapedAt', ['followersCount','postsCount']],
        'threads-post': ['Threads posts', 'code', 'observedAt', ['likes','replies','reposts','quotes']]
    };
    const names = {plays:'Plays',likes:'Likes',comments:'Comments',shares:'Shares',saves:'Saves',
        followers:'Followers',followersCount:'Followers',totalLikes:'Profile likes',videoCount:'Videos',
        postsCount:'Posts',replies:'Direct replies',reposts:'Reposts',quotes:'Quotes'};
    const limit = 20000;
    function requireIt(condition, message) {
        if (!condition) throw Error(message);
    }
    function csvRows(text) {
        const rows = [];
        let header, row = [], field = '', quoted = false, endQuote = false;
        const save = () => {
            row.push(field);
            field = '';
            endQuote = false;
            requireIt(row.length <= 1024, 'Too many columns. Try an original JSON export.');
        };
        function finish() {
            save();
            if (row.length > 1 || row[0].trim()) {
                if (!header) {
                    header = row.map(k => k.trim());
                    requireIt(header.every(Boolean) && new Set(header).size === header.length, 'Use unique, nonempty column headers.');
                } else {
                    requireIt(header.length === row.length, 'A CSV row has the wrong number of columns.');
                    rows.push(Object.fromEntries(header.map((k,i) => [k,row[i]])));
                    requireIt(rows.length <= limit, 'For more than 20,000 rows, use the Python code below.');
                }
            }
            row = [];
        }
        for (let i=0; i<text.length; i++) {
            const ch = text[i];
            if (quoted) {
                if (ch !== '"') field += ch;
                else if (text[i+1] === '"') { field += '"'; i++; }
                else { quoted = false; endQuote = true; }
            } else if (ch === ',') save();
            else if (ch === '\r' || ch === '\n') {
                if (ch === '\r' && text[i+1] === '\n') i++;
                finish();
            } else if (ch === '"' && !field && !endQuote) quoted = true;
            else {
                requireIt(!endQuote && ch !== '"', 'Unexpected quote in CSV. Use the original export.');
                field += ch;
            }
        }
        requireIt(!quoted, 'The last CSV field is missing a closing quote.');
        if (field || endQuote || row.length) finish();
        return rows;
    }
    function parse(raw, filename) {
        const text = raw.replace(/^\uFEFF/,'');
        const ext = filename.toLowerCase().split('.').pop();
        let rows;
        if (ext === 'csv') rows = csvRows(text);
        else {
            requireIt(['json','jsonl','ndjson'].includes(ext), 'Choose a JSON, JSON Lines or CSV file.');
            try {
                rows = ext === 'json' ? JSON.parse(text) :
                    text.split(/\r?\n/).filter(s => s.trim()).map(s => JSON.parse(s));
            } catch (_) { throw Error('Unable to read JSON. Export an array or use a .jsonl file for one object per line.'); }
        }
        requireIt(Array.isArray(rows) && rows.every(r => r && typeof r === 'object' && !Array.isArray(r)),
            'Use an export containing a list of rows.');
        requireIt(rows.length <= limit, 'For more than 20,000 rows, use the Python code below.');
        return rows;
    }
    function kind(row) {
        if (row.type === 'video' || row.type === 'profile') return 'tiktok-' + row.type;
        if ('code' in row && 'observedAt' in row) return 'threads-post';
        if ('id' in row && ('followersCount' in row || 'postsCount' in row)) return 'instagram-profile';
        throw Error('Unknown fields. Use the original export with its IDs and observation times.');
    }
    function time(value) {
        const match = typeof value === 'string' && /^(\d{4}-\d\d-\d\d)[T ]([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,6})?)?(?:Z|[+-]\d\d:\d\d)$/.exec(value);
        const t = Date.parse(value);
        const day = match && Date.parse(match[1]);
        requireIt(match && Number.isFinite(t) && Number.isFinite(day) && new Date(day).toISOString().slice(0,10) === match[1],
            'Each ID needs a valid observation time with a timezone.');
        return t;
    }
    function count(row,k) {
        if (k==='likes' && 'likesHidden' in row && String(row.likesHidden).toLowerCase() !== 'false') return null;
        const n=row[k];
        if (n == null || n === '' || n === 'null') return null;
        requireIt(((typeof n==='string' && /^\d+$/.test(n)) || typeof n==='number') &&
            Number.isSafeInteger(Number(n)) && Number(n)>=0, 'Use whole nonnegative values for '+names[k].toLowerCase()+'.');
        return Number(n);
    }
    function index(rows,label) {
        const groups = new Map();
        let duplicate = 0;
        rows.forEach((r,i) => {
            try {
                const group=kind(r), [,key,clock,metrics]=specs[group], value=r[key];
                requireIt((typeof value==='string' || Number.isSafeInteger(value)) &&
                    (key === 'code' ? /^[A-Za-z0-9_-]+$/ : /^[0-9]+$/).test(String(value)),
                    'Check '+key+'. Use an original export if a spreadsheet changed the ID.');
                const id=String(value), entry={at:time(r[clock]),values:metrics.map(k => count(r,k))};
                if (!groups.has(group)) groups.set(group,new Map());
                const seen=groups.get(group);
                if (seen.has(id)) {
                    const old=seen.get(id);
                    requireIt(old.at===entry.at && old.values.every((n,j)=>n===entry.values[j]),
                        'Two readings of one ID conflict. Keep one observation per file.');
                    duplicate++;
                } else seen.set(id, entry);
            } catch (e) { throw Error(label+' export, row '+(i+1)+'. '+e.message); }
        });
        return {groups,duplicate};
    }
    function compare(first, last) {
        const a=index(first,'Earlier'), b=index(last,'Later');
        const keys=[...new Set([...a.groups.keys(),...b.groups.keys()])].sort();
        requireIt(keys.length, 'Both files are empty. Choose exports with rows.');
        requireIt(new Set(keys.map(k=>k.split('-')[0])).size===1,'Use two exports from the same platform.');
        const groups={};
        for (const group of keys) {
            const left=a.groups.get(group)||new Map(), right=b.groups.get(group)||new Map();
            const items=[];
            const info={earlier:left.size,later:right.size,matched:0,earlierOnly:0,laterOnly:0};
            for (const id of new Set([...left.keys(),...right.keys()])) {
                const old=left.get(id), next=right.get(id);
                if (old && next) {
                    requireIt(next.at>old.at, 'A matched ID has no later observation. Check the file order and the two timestamps.');
                    info.matched++;
                } else if (old) info.earlierOnly++;
                else info.laterOnly++;
                items.push({id,old,next});
            }
            groups[group]={items,info};
        }
        return {groups,duplicateRows:{earlier:a.duplicate,later:b.duplicate}};
    }
    function metric(items,j) {
        const s={comparable:0,missing:0,increased:0,decreased:0,unchanged:0,earlier:0,later:0,delta:0};
        const rows=items.map(({id,old,next})=>{
            const x=old?old.values[j]:null, y=next?next.values[j]:null;
            let status,delta=null;
            if (!old) status='later';
            else if (!next) status='earlier';
            else if (x===null || y===null) {status='missing'; s.missing++;}
            else {
                status='comparable';delta=y-x;
                s[delta>0?'increased':delta<0?'decreased':'unchanged']++;
                s.comparable++;s.earlier+=x;s.later+=y;
                requireIt(Number.isSafeInteger(s.earlier) && Number.isSafeInteger(s.later),
                    'Totals exceed browser precision. Use the Python code below.');
            }
            return {id,x,y,status,delta};
        });
        if (!s.comparable) s.earlier=s.later=s.delta=null;
        else s.delta=s.later-s.earlier;
        return {summary:s,rows};
    }
    function table(group,items) {
        const keys=specs[group][3];
        const out=[['entity','sampleStatus','earlierUTC','laterUTC',
            ...keys.flatMap(k=>[k+'Earlier',k+'Later',k+'Delta'])]];
        for(const {id,old,next} of items) {
            const cells=[group+':'+id,old&&next?'matched':old?'earlier only':'later only',
                old?new Date(old.at).toISOString():'', next?new Date(next.at).toISOString():''];
            for(let j=0;j<keys.length;j++) {
                const x=old?old.values[j]:null, y=next?next.values[j]:null;
                cells.push(x,y,x==null || y==null?null:y-x);
            }
            out.push(cells);
        }
        // All cells are literals, ISO dates, prefixed validated IDs, or integers.
        return '\uFEFF'+out.map(row=>row.join(',')).join('\r\n')+'\r\n';
    }
    if (typeof module === 'object' && module.exports) module.exports={parse,compare,metric,table,specs};
    if (typeof document === 'undefined') return;
    const by=id=>document.getElementById('sg-'+id);
    const root=document.getElementById('growth');
    if (!root) return;
    const samples=JSON.parse(root.dataset.pairs);
    root.removeAttribute('data-pairs');
    const icons=[...root.querySelectorAll('[data-sg-sample]')];
    const landing=icons.find(button=>'#'+button.id===location.hash) || icons[0];
    function originalExample() {
        const key=landing.dataset.sgSample;
        show(samples[key],key);
    }
    const num=value=>value==null?'—':value.toLocaleString('en-US');
    const sign=value=>value==null?'—':(value>0?'+':value<0?'−':'')+num(Math.abs(value));
    const option=(label,val)=>new Option(label,val);
    const pageSize=10;
    const dateLabel=t=>new Date(t).toISOString().slice(0,16).replace('T',' ');
    let data,sample,group,page=0,list=[],generation=0;
    function sayError(message='') {
        by('error').hidden=!message;
        by('error').textContent=message;
    }
    function pageOfRows() {
        const filter=by('filter').value;
        const rows=filter==='all'?list:list.filter(r=>r.status===filter);
        const total=rows.length, pages=Math.ceil(total/pageSize), start=page*pageSize;
        by('count').textContent=total?num(start+1)+'–'+num(Math.min(start+pageSize,total))+' of '+num(total):'No results';
        const body=by('rows');
        body.replaceChildren();
        function cell(tr,text,tag='td') {
            const el=document.createElement(tag);
            el.textContent=text;tr.append(el);
            if (tag==='th') el.scope='row';
            return el;
        }
        if (!total) cell(body.insertRow(),'No IDs in this group.').colSpan=4;
        const reason={missing:'Missing count',earlier:'Earlier only',later:'Later only'};
        rows.slice(start,start+pageSize).forEach(item=>{
            const tr=body.insertRow();
            cell(tr,item.id,'th');cell(tr,num(item.x));cell(tr,num(item.y));
            const d=cell(tr,item.delta==null?reason[item.status]:sign(item.delta));
            if (item.delta==null) d.className='small';
            else d.className=item.delta>0?'sg-up':item.delta<0?'sg-down':'';
        });
        by('pages').hidden=pages<2;by('at').textContent='Page '+(page+1)+' of '+pages;
        by('prev').disabled=!page;by('next').disabled=page+1>=pages;
    }
    function draw() {
        const j=by('metric').selectedIndex;
        const metricName=names[specs[group][3][j]];
        const {items,info}=data.groups[group];
        const {summary:s,rows}=metric(items,j);
        const first=items.filter(x=>x.old).map(x=>x.old.at);
        const last=items.filter(x=>x.next).map(x=>x.next.at);
        const dateSpan=values=>{
            if(!values.length) return 'No rows';
            const a=dateLabel(Math.min(...values)), b=dateLabel(Math.max(...values));
            if(a===b)return a;
            return a+'–'+(a.slice(0,10)===b.slice(0,10)?b.slice(11):b);
        };
        by('label').textContent=(sample?'Example':'Your files')+' · '+specs[group][0];
        by('dates').textContent=dateSpan(first)+' → '+dateSpan(last)+' UTC';
        by('delta').textContent=s.comparable?sign(s.delta):'No comparison';
        by('delta').classList.toggle('sg-blank',!s.comparable);
        by('equation').textContent=s.comparable?num(s.earlier)+' → '+num(s.later)+' across '+num(s.comparable)+' comparable '+(s.comparable===1?'ID':'IDs'):
            info.matched?'No matching ID has both counts visible.':'The two samples have no IDs in common for this row type.';
        by('bar').hidden=!s.comparable;
        by('bar').replaceChildren(); by('legend').replaceChildren();
        for (const [label,k,c] of [['up','increased','rise'],['unchanged','unchanged','same'],['down','decreased','fall']]) {
            const bar=document.createElement('i');bar.className=c;bar.style.flex=String(s[k])+' 0 0';
            by('bar').append(bar);
            const li=document.createElement('li');li.className=c;li.textContent=num(s[k])+' '+label;
            by('legend').append(li);
        }
        const extra=data.duplicateRows;
        by('stats').textContent=num(info.matched)+' matched · '+num(info.earlierOnly)+' earlier only · '+num(info.laterOnly)+
            ' later only · '+num(s.missing)+' missing '+metricName.toLowerCase()+
            ((extra.earlier+extra.later)?' · '+num(extra.earlier+extra.later)+' duplicate rows skipped':'');
        list=rows.sort((a,b)=>(b.delta!=null)-(a.delta!=null) || Math.abs(b.delta)-Math.abs(a.delta) || a.id.localeCompare(b.id,'en'));
        by('caption').textContent=metricName+' by ID, largest changes first';
        by('download').textContent=sample?'Download sample CSV':'Download changes CSV';
        by('status').textContent=by('label').textContent+'. '+metricName+' change. '+by('delta').textContent+'. '+by('stats').textContent;
        page=0;pageOfRows();
    }
    function selectGroup() {
        group=by('layer').value;
        for (const tip of by('collect').querySelectorAll('[data-source]')) tip.hidden=tip.dataset.source!==group;
        by('metric').replaceChildren(...specs[group][3].map(k=>option(names[k],k)));
        by('filter').value='all';
        draw();
    }
    function show(pair,source) {
        const next=compare(...pair);
        // Validate all metrics before replacing a working report.
        for (const [key,stats] of Object.entries(next.groups)) specs[key][3].forEach((_,i)=>metric(stats.items,i));
        data=next;sample=source;
        const groups=Object.keys(data.groups);
        by('layer').replaceChildren(...groups.map(k=>option(specs[k][0],k)));
        by('layer-wrap').hidden=groups.length<2;
        icons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sgSample===source)));
        selectGroup();
    }
    function cancel() {
        generation++;by('run').disabled=false;by('run').textContent='Compare files';sayError();
    }
    function displayNames() {
        for(const id of ['first','last']){
            const el=by(id), f=el.files[0];
            el.parentElement.querySelector('[data-sg-name]').textContent=f?f.name:'Choose a file';
            el.parentElement.classList.toggle('sg-picked',!!f);
        }
    }
    for(const id of ['first','last']) by(id).addEventListener('change',()=>{
        cancel();displayNames();
        if (!sample) {originalExample();by('status').textContent='Files changed. Click Compare files to update the example.';}
    });
    icons.forEach(b=>b.addEventListener('click',()=>{
        cancel();show(samples[b.dataset.sgSample],b.dataset.sgSample);
    }));
    by('clear').addEventListener('click',()=>{
        cancel();by('first').value='';by('last').value='';displayNames();originalExample();
        by('status').textContent='Files cleared. Showing the '+landing.textContent+' example.';
    });
    by('run').addEventListener('click',async()=>{
        cancel();const step=generation;
        const files=[by('first').files[0],by('last').files[0]];
        by('run').disabled=true;by('run').textContent='Reading…';
        try {
            requireIt(files.every(Boolean),'Choose an earlier file and a later file.');
            requireIt(files.every(f=>f.size<=20000000),'Choose files up to 20 MB each. Use the Python code below for larger exports.');
            const pair=await Promise.all(files.map(async f=>parse(await f.text(),f.name)));
            if (step!==generation) return;
            show(pair,null);
            by('label').focus({preventScroll:true});
            if (by('label').getBoundingClientRect().bottom>innerHeight) by('label').scrollIntoView({block:'start'});
        } catch (e) {if(step===generation)sayError(e.message+' The displayed report has not changed.');}
        finally {if(step===generation){by('run').disabled=false;by('run').textContent='Compare files';}}
    });
    by('layer').addEventListener('change',selectGroup);
    by('metric').addEventListener('change',draw);
    by('filter').addEventListener('change',()=>{page=0;pageOfRows();});
    by('prev').addEventListener('click',()=>{page--;pageOfRows();});
    by('next').addEventListener('click',()=>{page++;pageOfRows();});
    by('download').addEventListener('click',()=>{
        const blob=new Blob([table(group,data.groups[group].items)],{type:'text/csv;charset=utf-8'});
        const anchor=document.createElement('a');
        const url=URL.createObjectURL(blob);
        anchor.download=group+(sample?'-example':'')+'-changes.csv';
        anchor.href=url;document.body.append(anchor);anchor.click();anchor.remove();
        setTimeout(()=>URL.revokeObjectURL(url),5000);
    });
    originalExample();
    by('interactive').hidden=false;
    by('taste').hidden=false;
    by('taste').querySelector('a').addEventListener('click',()=>{
        cancel();originalExample();
    });
})();
