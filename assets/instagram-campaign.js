/* A frozen, public observation. No network requests or uploads. */
(function () {
  "use strict";
  const format = new Intl.NumberFormat("en-US");
  const names = new Intl.ListFormat("en", { style: "short", type: "conjunction" });
  const num = n => n == null ? "—" : format.format(n);
  const properties = ["url", "timestamp", "seenOn", "profileCount", "likesCount", "commentsCount",
                      "interactions", "measuredAt", "timestampConflict"];
  function count(accounts) {
    const byCode = new Map();
    let total = 0, observations = 0, measured = 0;
    for (const account of accounts) {
      for (const [code, time, likes, comments, hidden] of account.posts) {
        if (!byCode.has(code)) byCode.set(code, []);
        const complete = hidden === false && likes !== null && comments !== null;
        byCode.get(code).push({name: account.name, at: account.at, time, likes, comments, hidden, complete});
        observations += 1;
        if (complete) {
          total += likes + comments;
          measured += 1;
        }
      }
    }
    const posts = [];
    let interactions = 0, covered = 0, shared = 0;
    for (const [code, readings] of byCode) {
      readings.sort((a, b) => b.at.localeCompare(a.at));
      const conflict = new Set(readings.map(r => r.time)).size > 1;
      const latest = readings[0];
      const best = conflict || latest.hidden ? undefined : readings.find(r => r.complete);
      const metric = best ? best.likes + best.comments : null;
      const sources = [...new Set(readings.map(r => r.name))].sort();
      if (best) { interactions += metric; covered += 1; }
      if (sources.length > 1) shared += 1;
      posts.push({
        url: "https://www.instagram.com/p/" + code + "/", timestamp: conflict ? "" : latest.time,
        seenOn: sources.join(" | "), profileCount: sources.length, likesCount: best ? best.likes : null,
        commentsCount: best ? best.comments : null, interactions: metric, measuredAt: best ? best.at : "",
        timestampConflict: conflict ? "True" : "False"
      });
    }
    posts.sort((a, b) => a.timestamp === b.timestamp ? (a.url > b.url ? -1 : a.url < b.url ? 1 : 0)
      : a.timestamp > b.timestamp ? -1 : 1);
    return {posts, observations, shared, covered,
            total: measured ? total : null, interactions: covered ? interactions : null};
  }

  function csv(posts) {
    const field = raw => {
      const value = String(raw == null ? "" : raw);
      return /[",\n\r]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
    };
    return "\uFEFF" + [properties, ...posts.map(p => properties.map(k => p[k]))]
      .map(line => line.map(field).join(",")).join("\r\n") + "\r\n";
  }

  function init(root) {
    const sel = q => root.querySelector(q);
    const data = JSON.parse(sel("script").textContent);
    const group = sel("#ig-group");
    const picker = sel(".ig-choices");
    const summary = sel("#ig-pick summary");
    const buttons = [sel(".ig-csv"), sel(".ig-copy")];
    const simple = sel("textarea");
    const msg = sel(".ig-message");
    const byName = new Map(data.accounts.map(a => [a.name, a]));
    const bars = root.querySelectorAll(".ig-bar");
    const examples = sel(".ig-examples");
    const examplesList = sel(".ig-examples ol");
    let result, selected, json;
    function update() {
      selected = Array.from(picker.querySelectorAll("input:checked"), item => item.value);
      const accounts = selected.map(name => byName.get(name));
      result = count(accounts);
      const {posts, observations, shared, covered, total, interactions} = result;
      const empty = selected.length === 0;
      summary.textContent = "Choose profiles (" + selected.length + " of " + picker.childElementCount + ")";
      for (const button of buttons) button.disabled = empty;
      simple.hidden = true;
      simple.value = "";
      msg.textContent = "";
      json = JSON.stringify({profiles: selected, maxProfiles: selected.length}, null, 2);
      sel(".ig-counts").textContent = empty ? "Select a profile to see its posts." :
        num(observations) + " appearances · " + num(posts.length) + " distinct posts · " + shared + " shared";
      sel(".ig-bars").hidden = empty;
      sel(".ig-buy").hidden = empty;
      const denominator = Math.max(1, total || 0, interactions || 0);
      bars.forEach((node, i) => {
        const value = i ? interactions : total;
        node.querySelector("strong").textContent = num(value);
        node.querySelector("i").style.width = ((value || 0) * 100 / denominator) + "%";
      });
      const extra = total == null || interactions == null ? null : total - interactions;
      sel(".ig-summary").textContent = empty ? "" : extra == null ? "No complete count was visible."
        : extra ? "Adding the profiles would count " + num(extra) + " extra likes and comments."
        : "The two totals agree for this selection.";
      sel(".ig-coverage").textContent = empty ? "" : num(covered) + " of " + num(posts.length) +
        " posts have both counts." + (covered === posts.length ? "" : " The rest are excluded from the combined total.");
      examples.hidden = !shared;
      examplesList.replaceChildren();
      if (shared) {
        examples.querySelector("summary").textContent = shared === 1 ? "See the shared post" : "See all " + shared + " shared posts";
        for (const p of posts.filter(item => item.profileCount > 1)) {
          const li = document.createElement("li");
          const link = document.createElement("a");
          link.href = p.url;
          link.textContent = names.format(p.seenOn.split(" | ").map(n => "@" + n));
          li.append(link, document.createTextNode(p.interactions == null ? " · Counts unavailable" :
            " · " + num(p.interactions) + " interactions"));
          examplesList.append(li);
        }
      }
      const fee = (selected.length * Number(root.dataset.price) / 1000000).toFixed(6)
        .replace(/0+$/, "").replace(/\.$/, "");
      sel(".ig-buy span").textContent = "A fresh run costs up to $" + fee + " for " + selected.length +
        (selected.length === 1 ? " profile." : " profiles.") + " Paste the copied JSON into Input.";
    }
    function reset() {
      picker.replaceChildren();
      for (const name of data.groups[Number(group.value)].accounts) {
        const label = document.createElement("label");
        const check = document.createElement("input");
        check.type = "checkbox";
        check.value = name;
        check.checked = true;
        label.append(check, document.createTextNode("@" + name));
        picker.append(label);
      }
      update();
    }
    group.addEventListener("change", reset);
    picker.addEventListener("change", update);
    sel(".ig-reset").addEventListener("click", reset);
    buttons[0].addEventListener("click", () => {
      if (!selected.length) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv(result.posts)], {type: "text/csv;charset=utf-8"}));
      a.download = "instagram-shared-posts-2026-12-29.csv";
      root.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      msg.textContent = "CSV prepared for " + result.posts.length + " distinct posts.";
    });
    buttons[1].addEventListener("click", async () => {
      if (!selected.length) return;
      const requested = json;
      try {
        await navigator.clipboard.writeText(requested);
        if (json === requested) msg.textContent = "Copied. Paste into the JSON input on Apify.";
      } catch (_) {
        if (json !== requested) return;
        simple.value = requested;
        simple.hidden = false;
        simple.focus();
        simple.select();
        msg.textContent = "Copy the selected JSON and paste it into Input on Apify.";
      }
    });
    reset();
    root.hidden = false;
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {count, csv};
  if (typeof document !== "undefined") document.querySelectorAll("[data-collabs]").forEach(init);
})();
