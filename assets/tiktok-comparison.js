/* All comparison and input preparation happen here. No remote calls or local storage. */
(function () {
  "use strict";
  const keys = ["username", "followers", "recentVideosRead", "recentAveragePlays", "recentMedianPlays", "scrapedAt"];
  const labels = {recentMedianPlays:"median plays", recentAveragePlays:"average plays", followers:"followers"};
  const {name, max, profiles} = typeof module !== "undefined" && module.exports
    ? require("./tiktok-input.js") : window.daemonTikTokInput;
  const count = x => Number.isSafeInteger(x) && x >= 0;
  const format = x => x.toLocaleString("en-US");
  function order(text, fee) {
    if (!Number.isSafeInteger(fee) || fee <= 0 || !Number.isSafeInteger(fee * max)) throw Error("Price unavailable.");
    const {names, repeats} = profiles(text);
    if (!names.length) return {input:null, message:"Add profiles for a cost estimate."};
    const usd = (names.length * fee / 1e6).toFixed(6).replace(/0{1,4}$/, "");
    const message = format(names.length) + (names.length === 1 ? " profile" : " profiles") +
      " · Up to $" + usd + " at list price." +
      (repeats ? " Repeated names removed (" + format(repeats) + ")." : "");
    return {input:JSON.stringify({profiles:names, output:"profiles"}, null, 2), message};
  }

  function readRows(rows) {
    if (!Array.isArray(rows) || rows.length < 1 || rows.length > max) throw Error("Choose a JSON array of 1 to 5,000 TikTok profile rows.");
    const seen = new Set();
    return rows.map((r,i) => {
      const fail = () => { throw Error("Check row " + (i+1) + ". Use a complete profiles-only JSON export."); };
      if (!r || typeof r.username !== "string" || !name.test(r.username) || r.username === "." || r.username === ".."
          || (r.type !== undefined && r.type !== "profile") || r.privateAccount
          || !count(r.recentVideosRead) || r.recentVideosRead > 15
          || !keys.slice(1,5).every(k => r[k] === null || count(r[k]))
          || !r.recentVideosRead && (r.recentMedianPlays !== null || r.recentAveragePlays !== null)
          || typeof r.scrapedAt !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(r.scrapedAt)
          || Number.isNaN(Date.parse(r.scrapedAt))) fail();
      const handle = r.username.toLowerCase();
      if (seen.has(handle)) throw Error("Repeated account in row " + (i+1) + ". Choose one measurement per profile.");
      seen.add(handle);
      // Keep just the six public data fields. No links, bios, identifiers or other columns.
      return Object.fromEntries(keys.map(k => [k, k === "username" ? handle : r[k]]));
    });
  }

  function ranked(rows, key) {
    if (!Object.hasOwn(labels, key)) throw Error("Choose a ranking.");
    return [...rows].sort((a,b) => (b[key] ?? -1) - (a[key] ?? -1) ||
      (a.username < b.username ? -1 : a.username > b.username ? 1 : 0));
  }
  function csv(rows, key) {
    // All accepted fields are numbers, null, restricted handles or UTC dates.
    return [keys.join(","), ...ranked(readRows(rows), key).map(r => keys.map(k => r[k] ?? "").join(","))].join("\r\n") + "\r\n";
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {order, readRows, ranked, csv};
    return;
  }

  const root = document.querySelector("[data-tt]");
  if (!root) return;
  const find = q => root.querySelector(q);
  const sample = readRows(JSON.parse(find("script").textContent));
  const tabs = [...root.querySelectorAll("[data-sort]")];
  const visible = 5;
  const bars = find(".tt-bars");
  const more = find("[data-more]");
  const reset = find("[data-reset]");
  const file = find("#tt-file");
  const fileStatus = find(".tt-import-status");
  let rows = sample, key = "recentMedianPlays", shown = visible, request = 0;

  function draw() {
    const items = ranked(rows, key);
    const peak = items[0][key];
    const known = items.filter(r => r[key] !== null).length;
    const limit = Math.min(items.length, shown);
    const gap = items.length - known;
    const extra = rows === sample ? "12 brands · 29 Dec 2026" : "Your export · " + format(items.length) + (items.length === 1 ? " profile" : " profiles");
    find(".tt-source").textContent = extra;
    find(".tt-status").textContent = "Showing " + format(limit) + " of " + format(items.length) + " by " +
      labels[key] + (gap ? ". Missing values last (" + format(gap) + ")." : ".");
    reset.hidden = rows === sample;
    more.hidden = items.length <= visible;
    more.textContent = limit === items.length ? "Show top 5" : items.length <= shown + 50 ?
       "Show all " + format(items.length) : "Show 50 more";
    for (const btn of tabs) btn.setAttribute("aria-pressed", String(key === btn.dataset.sort));
    const part = document.createDocumentFragment();
    for (const row of items.slice(0,limit)) {
      const li = document.createElement("li");
      const handle = document.createElement("span");
      handle.textContent = "@" + row.username;
      const value = document.createElement("strong");
      value.textContent = row[key] === null ? "Unavailable" : format(row[key]);
      const track = document.createElement("div");
      track.className = "tt-track";
      track.setAttribute("aria-hidden","true");
      const fill = document.createElement("div");
      fill.style.width = peak ? 100 * (row[key] ?? 0) / peak + "%" : "0%";
      track.append(fill);
      const sub = document.createElement("small");
      sub.textContent = key === "followers" ? row.scrapedAt.slice(0,10) + " UTC" :
        row.recentVideosRead === 1 ? "1 post" : format(row.recentVideosRead) + " posts";
      li.append(handle,value,track,sub);
      part.append(li);
    }
    bars.replaceChildren(part);
    find("[data-save]").textContent = "Download ranking CSV";
  }
  for (const btn of tabs) btn.addEventListener("click", () => { key=btn.dataset.sort; draw(); });
  more.addEventListener("click", () => { shown = shown >= rows.length ? visible : Math.min(shown+50, rows.length); draw(); });
  find("[data-save]").addEventListener("click", () => {
    const url=URL.createObjectURL(new Blob([csv(rows,key)],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");
    a.download="tiktok-" + (rows===sample?"sample-":"") + key + ".csv";
    a.href=url;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url), 2000);
  });
  reset.addEventListener("click", () => {
    ++request;
    rows=sample; shown=visible; file.value=""; fileStatus.textContent="";
    draw();
    tabs.find(b=>b.dataset.sort===key).focus();
  });
  file.addEventListener("change", async () => {
    const token=++request;
    const source=file.files[0];
    if (!source) return;
    try {
      if (source.size>16*1024*1024) throw Error("Use a profile export up to 16 MB.");
      let parsed;
      try { parsed=JSON.parse((await source.text()).replace(/^\uFEFF/,"")); }
      catch { throw Error("Choose a JSON file exported by TikTok Profile Scraper."); }
      if (token!==request) return;
      const fresh=readRows(parsed);
      rows=fresh; shown=visible; draw();
      fileStatus.textContent="Loaded " + format(rows.length) + (rows.length===1 ? " account." : " accounts.") + " Your ranking is above.";
      tabs.find(b=>b.dataset.sort===key).focus();
    } catch(err) {
      if (token===request) fileStatus.textContent=err.message + " The previous ranking is unchanged.";
    } finally {
      if (request===token) file.value="";
    }
  });
  const text=find("#tt-accounts"), copy=find("[data-copy]"), fallback=find("[data-fallback]");
  const notice=find("[data-notice]");
  const quote=find(".tt-quote");
  let input=null;
  function update() {
    input=null;
    notice.textContent=""; fallback.hidden=true; fallback.value="";
    try {
      const data=order(text.value,Number(root.dataset.fee));
      quote.textContent=data.message;
      input=data.input;
    } catch (e) { quote.textContent=e.message; }
    copy.disabled=!input;
  }
  text.addEventListener("input",update);
  copy.addEventListener("click",async () => {
    update();
    if(!input) return;
    const current=input;
    try {
      await navigator.clipboard.writeText(current);
      if(current===input) notice.textContent="Copied. Paste this into the Apify JSON tab.";
    } catch {
      if(current!==input) return;
      fallback.hidden=false; fallback.value=current; fallback.focus(); fallback.select();
      notice.textContent="Copy the selected JSON below.";
    }
  });
  update(); draw(); root.hidden=false;
})();
