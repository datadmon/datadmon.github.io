/* Device-only profile list cleanup. No fetching, analytics, storage or background actions. */
(() => {
  'use strict';
  const networks = {
    tiktok: {title:'TikTok', per:10, batch:2000, url:'https://www.tiktok.com/@'},
    instagram: {title:'Instagram', per:1, batch:1000, url:'https://www.instagram.com/'},
    threads: {title:'Threads', per:4, batch:100, url:'https://www.threads.com/@'}
  };
  const reserved = new Set('p reel reels tv stories accounts explore about legal help direct challenge web developer api share oauth directory'.split(' '));
  // Match the whole link, not an embedded handle or userinfo portion of a URL.
  const link = /^(?:https?:\/\/)?((?:(?:www|m)\.)?(?:instagram|tiktok)\.com|(?:www\.)?threads\.(?:com|net))\/(@?)([a-z0-9_.]{1,40})\/?(?:[?#][^\s\\]*)?$/i;
  const bare = /^@?([a-z0-9_.]{1,40})$/i;
  function parse(line, fallback) {
    if (/[\s\x00-\x1F\x7F-\x9F]/u.test(line)) return null;
    const match = link.exec(line);
    let key, name;
    if (match) {
      key = match[1].toLowerCase().replace(/^(m|www)\./,'').split('.')[0];
      if (key !== 'instagram' && !match[2]) return null;
      name = match[3].toLowerCase();
    } else {
      const user = bare.exec(line);
      if (!user || !Object.hasOwn(networks,fallback)) return null;
      key = fallback;
      name = user[1].toLowerCase();
    }
    if (/^\.|\.$|\.\./.test(name) || (key !== 'tiktok' && name.length > 30)) return null;
    if (key === 'instagram' && reserved.has(name)) return null;
    return [key,name];
  }
  function group(raw, fallback='') {
    if (raw.length > 1500000) throw Error('Use a smaller list, up to 1.5 million characters at a time.');
    const lists = {instagram:new Set(),tiktok:new Set(),threads:new Set()};
    const invalid = [];
    const rows = ['platform,username,profile_url'];
    let repeats = 0, needNetwork = false;
    for (const [n,line] of raw.split(/\r\n?|\n/).entries()) {
      const value = line.trim();
      if (!value) continue;
      const result = parse(value,fallback);
      if (!result) {
        if (!fallback && bare.test(value)) needNetwork = true;
        invalid.push(n+1);
        continue;
      }
      const [key,user] = result;
      if (lists[key].has(user)) { repeats++; continue; }
      lists[key].add(user);
      // Validation above restricts all three CSV cells to non-formula characters.
      rows.push([networks[key].title,user,networks[key].url+user].join(','));
    }
    if (invalid.length) {
      const hint = needNetwork ? 'Choose a network for plain usernames. Use full links for other networks.' :
        'Use profile links, without post IDs or other text.';
      throw Error('Check line'+(invalid.length===1?' ':'s ')+invalid.slice(0,6).join(', ')+(invalid.length>6?' and '+(invalid.length-6)+' more':'')+'. '+hint);
    }
    const groups = {};
    for (const [key,network] of Object.entries(networks)) {
      const names = Array.from(lists[key]);
      if (!names.length) continue;
      const batches = [];
      for (let start=0;start<names.length;start+=network.batch) {
        const profiles = names.slice(start,start+network.batch);
        const job = {profiles};
        if (key==='tiktok') Object.assign(job,{maxVideosPerProfile:network.per,sortBy:'newest',output:'videos'});
        if (key==='threads') job.maxPosts=network.per*profiles.length;
        batches.push(job);
      }
      groups[key] = {batches,count:names.length,rows:names.length*network.per};
    }
    return {groups,repeats,count:rows.length-1,csv:rows.join('\r\n')+'\r\n'};
  }
  const money = micros => '$'+(micros/1000000).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:6});
  if (typeof document==='undefined') {
    if (typeof module!=='undefined') module.exports={parse,group,money};
    return;
  }
  const $ = id=>document.getElementById('sl-'+id);
  const tool = document.getElementById('profile-list');
  const rates = JSON.parse(tool.dataset.prices);
  const cards = Array.from(tool.querySelectorAll('[data-list-card]'));
  let blob, report, revision=0;
  function batch(card) {
    const key=card.dataset.listCard;
    const plan=report.groups[key];
    const select=card.querySelector('select');
    const job=plan.batches[select.selectedIndex];
    const max=networks[key].per*job.profiles.length;
    card.querySelector('textarea').value=JSON.stringify(job,null,2);
    card.querySelector('[data-sl-info]').textContent=job.profiles.length.toLocaleString('en-US')+' account'+(job.profiles.length===1?'':'s')+
      ' in this run. Up to '+max.toLocaleString('en-US')+' row'+(max===1?'':'s')+'.';
    card.querySelector('[data-sl-fee]').textContent='Up to '+money(max*rates[key]);
    card.querySelector('[data-sl-status]').textContent='';
    revision++;
  }
  function refresh() {
    revision++;
    if (blob) URL.revokeObjectURL(blob);
    blob=report=null;
    $('csv').removeAttribute('href');
    $('total').textContent='';
    $('ready').hidden=$('export').hidden=true;
    for (const card of cards) {
      card.hidden=true;
      card.querySelector('textarea').value='';
      card.querySelector('select').replaceChildren();
      card.querySelector('[data-sl-status]').textContent='';
    }
    const raw=$('input').value;
    $('example').disabled=!!raw.trim();
    try { report=group(raw,$('default').value); }
    catch(e) { $('summary').textContent=e.message;return; }
    if (!report.count) {
      $('summary').textContent='Paste your list or try the example. You’ll see separate inputs for each platform and one combined CSV.';
      return;
    }
    $('summary').textContent=report.count.toLocaleString('en-US')+' account'+(report.count===1?'':'s')+' after removing '+
      report.repeats.toLocaleString('en-US')+' duplicate'+(report.repeats===1?'':'s')+'.';
    let total=0,runs=0;
    for (const card of cards) {
      const key=card.dataset.listCard;
      const plan=report.groups[key];
      if (!plan) continue;
      const select=card.querySelector('select');
      for (const [i,job] of plan.batches.entries()) {
        select.add(new Option('Batch '+(i+1)+' of '+plan.batches.length+' · '+job.profiles.length+' accounts',String(i)));
      }
      select.parentElement.hidden=plan.batches.length===1;
      total+=plan.rows*rates[key];runs+=plan.batches.length;
      batch(card);
      card.hidden=false;
    }
    blob=URL.createObjectURL(new Blob([report.csv],{type:'text/csv;charset=utf-8'}));
    $('csv').href=blob;
    $('total').textContent='Optional live data for all accounts would cost up to '+money(total)+' across '+runs+' run'+(runs===1?'':'s')+'.';
    $('ready').hidden=$('export').hidden=false;
  }
  for (const card of cards) {
    card.querySelector('select').addEventListener('change',()=>batch(card));
    card.querySelector('[data-sl-copy]').addEventListener('click',async()=>{
      const input=card.querySelector('textarea');
      if (card.hidden||!input.value) return;
      const stamp=++revision;
      const msg=card.querySelector('[data-sl-status]');
      try {
        await navigator.clipboard.writeText(input.value);
        if (stamp===revision) msg.textContent='Copied. Review your input before starting the paid run.';
      } catch {
        if (stamp!==revision) return;
        card.querySelector('details').open=true;input.focus();input.select();
        msg.textContent='Input selected. Use your device’s Copy command.';
      }
    });
  }
  $('input').addEventListener('input',refresh);
  $('default').addEventListener('change',refresh);
  $('clear').addEventListener('click',()=>{ $('input').value='';$('default').value='';refresh();$('input').focus(); });
  $('example').addEventListener('click',()=>{
    if ($('input').value.trim()) return;
    $('input').value=['tiktok.com/@nasa','instagram.com/nasa/','https://www.threads.com/@nasa','instagram.com/NASA','threads.net/@netflix'].join('\n');
    refresh();
  });
  tool.querySelector('[data-sl-ready]').hidden=false;
  refresh();
})();
