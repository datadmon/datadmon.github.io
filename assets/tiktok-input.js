/* Accept the same profile list on both TikTok tools. No paid request is sent here. */
(function () {
  "use strict";
  const max=5000;
  const name = /^[a-z0-9_.]{1,40}$/i;
  function profiles(text) {
    const unique = new Set();
    let repeats = 0;
    for (const [ix, raw] of text.split(/\r\n?|\n/).entries()) {
      const line = raw.trim();
      if (!line) continue;
      const link = /^(?:https?:\/\/)?(?:www\.|m\.)?tiktok\.com\/@([a-z0-9_.]{1,40})\/?(?:[?#].*)?$/i.exec(line);
      const handle = (link ? link[1] : line.replace(/^@/, "")).toLowerCase();
      if (!name.test(handle) || handle === "." || handle === "..") {
        throw Error("Check line " + (ix+1) + ". Use one name or a TikTok profile link per line.");
      }
      if (unique.has(handle)) repeats++;
      unique.add(handle);
      if (unique.size > max) throw Error("Use at most 5,000 different names per run.");
    }
    return {names:[...unique], repeats};
  }
  const input = Object.freeze({profiles, max, name});
  if (typeof module !== "undefined" && module.exports) module.exports=input;
  else window.daemonTikTokInput=input;
})();
