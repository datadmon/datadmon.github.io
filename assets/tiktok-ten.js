/* The last-ten calculator reads a local export. There is no upload or persistence. */
(function () {
  "use strict";
  const node = typeof module !== "undefined" && module.exports;
  const {profiles, max, name} = node ? require("./tiktok-input.js") : window.daemonTikTokInput;
  const display = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
  const number = n => n == null ? "—" : display.format(n);
  const ratio = r => r == null ? "—" : (100*r).toFixed(2) + "%";
  const validCount = n => Number.isSafeInteger(n) && n >= 0 && n <= 1e13;
  const windowSize = 10;
  const day = 86400000;
  const fields = ["likes", "comments", "shares", "saves"];
  const comma = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/;
  const normal = x => x === null || validCount(x);
  const compare = (a,b) => a===b ? 0 : a<b ? -1 : 1;

  function manual(text) {
    const parts = text.trim() ? text.trim().split(/[ \t\r\n]+/) : [];
    if (parts.length > windowSize) throw Error("Use up to 10 view counts. For more profiles, open a video export below.");
    return parts.map((raw,i) => {
      const short = /^(\d+(?:\.\d{1,3})?)([kmb])$/i.exec(raw);
      const value = short ? Math.round(Number(short[1]) * ({k:1e3,m:1e6,b:1e9})[short[2].toLowerCase()])
        : comma.test(raw) ? Number(raw.replace(/,/g, "")) : NaN;
      if (!validCount(value)) throw Error("Check count " + (i+1) + ". Use 12,500 or 12.5K. Separate posts with spaces or new lines.");
      return value;
    });
  }
  function stats(counts) {
    if (!counts.length) return null;
    const sorted = [...counts].sort((a,b) => a-b);
    const n = sorted.length;
    const total = sorted.reduce((sum,x)=>sum+x,0);
    const best = sorted[n-1];
    return {total, mean:total/n, median:(sorted[(n-1)>>1]+sorted[n>>1])/2, best, share:total?best/total:null};
  }
  function instant(s) {
    if (typeof s !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(s)) return NaN;
    const t = Date.parse(s);
    return Number.isFinite(t) && new Date(t).toISOString().slice(0,19)===s.slice(0,19) ? t : NaN;
  }
  function read(rows) {
    if (!Array.isArray(rows) || !rows.length || rows.length > 100000) throw Error("Open a JSON array of 1 to 100,000 TikTok rows.");
    const users = new Map(), ids = new Set();
    for (const [i,r] of rows.entries()) {
      const bad = () => { throw Error("Check row " + (i+1) + ". Export all columns from the TikTok videos dataset as JSON."); };
      if (!r || typeof r !== "object" || Array.isArray(r)) bad();
      if (r.type === "profile") continue;
      if (r.type !== "video" || typeof r.id !== "string" || !/^[0-9]{12,22}$/.test(r.id)
        || typeof r.username !== "string" || !name.test(r.username) || /^\.{1,2}$/.test(r.username)
        || !normal(r.authorFollowers) || !normal(r.plays) || !normal(r.photoCount)
        || !fields.every(k=>normal(r[k])) || typeof r.isAd !== "boolean" || typeof r.isPinned !== "boolean") bad();
      const when = instant(r.publishedAt), at = instant(r.scrapedAt);
      if (!Number.isFinite(when) || !Number.isFinite(at) || when > at) bad();
      if (ids.has(r.id)) throw Error("Repeated post in row " + (i+1) + ". Choose one export with unique post IDs.");
      ids.add(r.id);
      const handle = r.username.toLowerCase();
      if (!users.has(handle)) users.set(handle,[]);
      if (users.size > max) throw Error("Open up to 5,000 different accounts at a time.");
      const actions = fields.every(k=>validCount(r[k])) ? fields.reduce((n,k)=>n+r[k],0) : null;
      // Drop captions and supplied URLs. Links use a validated username, post type and digit string.
      users.get(handle).push({id:r.id, when, at, actions, followers:r.authorFollowers, views:r.plays,
        ad:r.isAd, pinned:r.isPinned, photo:!!r.photoCount});
    }
    if (!users.size) throw Error("This report needs video rows. Use Videos as the output, then export JSON.");
    for (const posts of users.values()) {
      posts.sort((a,b)=>b.when-a.when || b.id.length-a.id.length || compare(b.id,a.id));
      const newest = posts.reduce((t,p)=>Math.max(t,p.at),0);
      if (posts.some(p=>newest-p.at>day)) throw Error("Choose one run per account. This file mixes collection dates.");
    }
    return users;
  }
  function summarize(users, {skipAds=false, videoOnly=false}={}) {
    const result=[];
    for (const [username,all] of users) {
      const list=all.filter(p=>(!skipAds || !p.ad) && (!videoOnly || !p.photo)).slice(0,windowSize);
      const ready=list.length===windowSize && list.every(p=>p.views!==null);
      const newest=all.reduce((a,b)=>a.at>=b.at?a:b);
      const profile="https://www.tiktok.com/@"+username;
      const counts=list.map(p=>p.views);
      const summary=ready?stats(counts):null;
      const top=ready?list.find(p=>p.views===summary.best):null;
      const rate=ready && summary.total && list.every(p=>p.actions!==null)
        ? list.reduce((sum,p)=>sum+p.actions,0)/summary.total : null;
      const latest=list.length?list[0].when:null;
      result.push({
        username, profile, followers:newest.followers, posts:list.length,
        status:ready?"Complete":list.length<windowSize?"Short sample":"Missing views",
        average:summary?.mean??null, median:summary?.median??null, best:summary?.best??null,
        bestUrl:top?profile+(top.photo?"/photo/":"/video/")+top.id:"",
        rate, active:latest===null?null:newest.at-latest<=7*day,
        lastPost:latest===null?"":new Date(latest).toISOString(),
        observed:new Date(newest.at).toISOString(), ads:list.filter(p=>p.ad).length,
        photos:list.filter(p=>p.photo).length, pinned:list.filter(p=>p.pinned).length,
        counts, videoOnly, skipAds
      });
    }
    return result.sort((a,b)=>(b.average??-1)-(a.average??-1) || compare(a.username,b.username));
  }
  function filter(rows,{minimum="",active=false,complete=false}={}) {
    if (minimum && (!comma.test(minimum)||!validCount(Number(minimum.replace(/,/g,""))))) throw Error("The minimum must be a whole number of views.");
    const threshold=minimum?Number(minimum.replace(/,/g,"")):null;
    return rows.filter(r=>(!active || r.active) && (!complete || r.average!==null)
      && (threshold===null || (r.average!==null && r.average>=threshold)));
  }
  function table(rows,separator=",") {
    const names=["username","profile","followers","posts","status","average","median","best","bestUrl","engagementPercent",
      "activeLast7Days","lastPostUTC","observedUTC","ads","photos","pinned","videosOnly","excludeFlaggedAds"];
    // Numeric fields, validated handles, HTTPS links and generated strings only.
    return [names,...rows.map(r=>[r.username,r.profile,r.followers,r.posts,r.status,r.average,r.median,r.best,r.bestUrl,
      r.rate==null?null:(100*r.rate).toFixed(4),r.active,r.lastPost,r.observed,r.ads,r.photos,r.pinned,r.videoOnly,r.skipAds])]
      .map(record=>record.map(x=>x??"").join(separator)).join("\r\n")+"\r\n";
  }
  function prepare(text, fee, limit) {
    if (!Number.isSafeInteger(fee) || fee<=0 || ![10,20].includes(limit) || !Number.isSafeInteger(max*limit*fee))
      throw Error("Could not check the price.");
    const {names,repeats}=profiles(text);
    if (!names.length) return {input:null, message:"Add profiles for an estimate. Nothing runs on this page."};
    const ceiling=names.length*limit;
    const price=(fee*ceiling/1e6).toFixed(6).replace(/0{1,4}$/,"");
    return {
      input:JSON.stringify({profiles:names,output:"videos",sortBy:"newest",maxVideosPerProfile:limit}, null, 2),
      message:number(names.length)+(names.length===1?" profile":" profiles")+" · Up to "+number(ceiling)+" posts · Up to $"+price+
        (repeats?" · "+number(repeats)+" repeated "+(repeats===1?"name":"names")+" removed":"")
    };
  }
  if (node) {
    module.exports={manual,stats,read,summarize,filter,table,prepare};
    return;
  }

  const root=document.querySelector("[data-ten]");
  if (!root) return;
  const find=selector=>root.querySelector(selector);
  const mk=(tag,txt,cls)=>{
    const el=document.createElement(tag);
    if (txt!=null) el.textContent=txt;
    if (cls) el.className=cls;
    return el;
  };
  const sample=read(JSON.parse(find("[data-sample]").textContent));
  const startRows=summarize(sample);
  const values=find("#ten-views"), label=find("[data-label]"), note=find("[data-check]");
  const chart=find("[data-bars]");
  function calculate(source="") {
    let counts=[], problem="";
    try { counts=manual(values.value); }
    catch(e) {problem=e.message;}
    const result=stats(counts);
    label.textContent=source || "Your view counts";
    note.textContent=problem || (result?number(counts.length)+(counts.length===1?" post":" posts")+" · "+number(result.total)+" views in total"+
      (result.share==null?"":" · Top post accounts for "+ratio(result.share)):"Enter at least one view count.");
    values.setAttribute("aria-invalid",String(!!problem));
    for (const key of ["mean","median","best"]) find("[data-"+key+"]").textContent=number(result?.[key]);
    chart.replaceChildren();
    chart.setAttribute("aria-label",counts.length?"View counts in the order entered, "+counts.map(number).join(", "):"No counts to plot");
    for (const [i,n] of counts.entries()) {
      const bar=mk("span");
      bar.title="Post "+(i+1)+" · "+number(n)+" views";
      bar.className=n===result.best?"peak":"";
      bar.style.height=(result.best?100*n/result.best:0)+"%";
      if (n>0) bar.style.minHeight="2px";
      chart.append(bar);
    }
  }
  function use(row,scroll=false) {
    values.value=row.counts.map(number).join(" ");
    calculate("@"+row.username+" · "+row.observed.slice(0,10)+" UTC"+(row.videoOnly?" · Videos only":"")+(row.skipAds?" · Ad flags excluded":""));
    if(scroll) {
      values.focus({preventScroll:true});
      find("#ten-check").scrollIntoView({block:"start"});
    }
  }
  function resetOne() { use(startRows.find(r=>r.username==="nasa")); }
  values.addEventListener("input",()=>calculate());
  find("[data-clear]").addEventListener("click",()=>{values.value="";calculate();values.focus();});
  find("[data-example]").addEventListener("click",resetOne);
  resetOne();

  const minimum=find("#ten-min"), active=find("#ten-active"), video=find("#ten-video");
  const ads=find("#ten-ads"), complete=find("#ten-full"), source=find("#ten-source");
  const status=find("[data-status]"), tbody=find("tbody"), more=find("[data-more]");
  const save=find("[data-save]"), reset=find("[data-reset]"), notice=find("[data-file]");
  let users=sample, visible=25, matches=[], load=0;
  function draw() {
    const rows=summarize(users,{skipAds:ads.checked,videoOnly:video.checked});
    const limited=rows.filter(r=>r.average===null).length;
    const size=users.size;
    const scope=users===sample?"Example · 29 Dec 2026":"Your export";
    let problem="";
    try { matches=filter(rows,{minimum:minimum.value.trim(),active:active.checked,complete:complete.checked}); }
    catch(e) { problem=e.message; matches=[]; }
    minimum.setAttribute("aria-invalid",String(!!problem));
    status.textContent=scope+" · "+(problem || number(matches.length)+" of "+number(size)+(size===1?" account":" accounts")+
      (limited?" · "+number(limited)+" without ten measured posts before the shortlist filters.":""));
    save.disabled=!matches.length;
    more.hidden=matches.length<=visible;
    const content=document.createDocumentFragment();
    for (const row of matches.slice(0,visible)) {
      const tr=mk("tr");
      const creator=mk("th"); creator.scope="row";
      const handle=mk("a","@"+row.username);
      handle.href=row.profile;
      creator.append(handle,mk("small",row.lastPost?"Last post "+row.lastPost.slice(0,10):"No matching posts"));
      const best=mk("td");
      if (row.bestUrl) {
        const link=mk("a",number(row.best)); link.href=row.bestUrl;
        link.setAttribute("aria-label","Best post for @"+row.username+", "+number(row.best)+" views");
        best.append(link);
      } else best.textContent="—";
      const countCell=mk("td");
      const info=mk("small",number(row.ads)+" ad flags · "+number(row.photos)+" photos");
      if (row.average!==null) {
        const inspect=mk("button","Check 10","ten-link");
        inspect.type="button";
        inspect.setAttribute("aria-label","Check ten posts by @"+row.username);
        inspect.addEventListener("click",()=>use(row,true));
        countCell.append(inspect);
      } else countCell.append(mk("span",row.status==="Short sample"?row.posts+" of 10":"Missing views"));
      countCell.append(info);
      tr.append(creator,mk("td",number(row.followers)),mk("td",number(row.average),"ten-avg"),
        mk("td",number(row.median)),best,mk("td",ratio(row.rate)),countCell);
      content.append(tr);
    }
    tbody.replaceChildren(content);
    find(".ten-scroll").hidden=!matches.length;
    find("[data-empty]").hidden=!!matches.length || !!problem;
    if (!more.hidden) more.textContent="Show "+number(Math.min(25,matches.length-visible))+" more";
  }
  function resetFilters() {
    minimum.value="";
    for (const el of [active,complete,video,ads]) el.checked=false;
    visible=25;
  }
  for (const el of [minimum,active,complete,video,ads]) el.addEventListener("input",()=>{visible=25;draw();});
  more.addEventListener("click",()=>{visible+=25;draw();});
  save.addEventListener("click",()=>{
    if (!matches.length) return;
    const blob=new Blob([table(matches)],{type:"text/csv;charset=utf-8"});
    const a=mk("a");
    const url=a.href=URL.createObjectURL(blob);
    a.download=users===sample?"tiktok-last-ten-example.csv":"tiktok-last-ten.csv";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  });
  function restore() {
    ++load;
    users=sample;
    source.value="";notice.textContent="";
    resetFilters();resetOne();draw();
  }
  reset.addEventListener("click",restore);
  source.addEventListener("change",async()=>{
    const record=source.files[0];
    if (!record) return;
    const ticket=++load;
    notice.textContent="Reading in this tab…";
    save.disabled=true;
    try {
      if (record.size>64*1024*1024) throw Error("Use a JSON file up to 64 MB. Split a large export by account.");
      let parsed;
      try { parsed=JSON.parse((await record.text()).replace(/^\uFEFF/,"")); }
      catch { throw Error("Choose a JSON file exported by TikTok Profile Scraper."); }
      if (ticket!==load) return;
      const next=read(parsed);
      users=next;resetFilters();draw();
      notice.textContent="Loaded your file. Check Run summary for accounts that returned no rows.";
    } catch(e) {
      if (ticket!==load) return;
      notice.textContent=e.message+" The previous table is unchanged.";
      save.disabled=!matches.length;
    } finally {
      if (ticket===load) source.value="";
    }
  });
  draw();

  const text=find("#ten-names"), limit=find("#ten-limit"), price=find("[data-price]");
  const copy=find("[data-copy]"), msg=find("[data-copy-status]"), fallback=find("[data-fallback]");
  let input;
  function quote() {
    fallback.hidden=true;fallback.value="";msg.textContent="";
    try {
      const prepared=prepare(text.value,Number(root.dataset.fee),Number(limit.value));
      price.textContent=prepared.message;
      input=prepared.input;
    } catch(e) {
      input=null;
      price.textContent=e.message;
    }
    copy.disabled=!input;
  }
  text.addEventListener("input",quote);
  limit.addEventListener("change",quote);
  copy.addEventListener("click",async()=>{
    if (!input) return;
    const current=input;
    try {
      await navigator.clipboard.writeText(current);
      if (current===input) msg.textContent="Copied. Paste it into the JSON tab on Apify.";
    } catch {
      if (current!==input) return;
      fallback.value=current;
      fallback.hidden=false;
      fallback.focus();fallback.select();
      msg.textContent="Copy the selected JSON and paste it into the JSON tab on Apify.";
    }
  });
  quote();
  root.hidden=false;
})();
