// weeknav.js — keeps old pages pointed at the current week (Mack 2026-12-23, Scott: "It doesn't refresh to the current week").
// Loaded by faces.js and players.js, so every board and pre-game page gets it without being rebuilt.
// Reads current-week.txt (written by scripts/nfl_site_week.py each Tuesday). On a page from an earlier week:
//   1. the site-nav "Picks" tab goes to the current week's board;
//   2. an old picks board shows a banner linking to the current board (no forced jump: the hub's archive links still work).
(async () => {
  const me = location.pathname.match(/\/(picks|broncos)\/week(\d+)\.html$/) || location.pathname.match(/\/(games)\/week(\d+)-[^/]*\.html$/);
  if (!me) return;
  const kind = me[1], mine = +me[2];
  let cur;
  try { cur = parseInt((await (await fetch("../current-week.txt?t=" + Date.now(), { cache: "no-store" })).text()).trim(), 10); } catch (e) { return; }
  if (!cur || cur <= mine) return;
  const href = "../picks/week" + cur + ".html";
  for (const a of document.querySelectorAll('nav.site-nav a[href*="picks/week"]')) { a.setAttribute("href", href); a.removeAttribute("aria-current"); }
  if (kind !== "picks" || document.getElementById("wk-now")) return;
  const b = document.createElement("a");
  b.id = "wk-now"; b.href = href;
  b.style.cssText = "display:block;margin:12px 0;padding:12px 16px;border-radius:10px;background:#fe5200;color:#fff;font:700 16px/1.35 Barlow,system-ui,sans-serif;text-decoration:none;text-align:center";
  b.textContent = "This is the Week " + mine + " board. The Week " + cur + " board is open \u2192";
  const nav = document.querySelector("nav.site-nav");
  if (nav) nav.after(b); else document.body.prepend(b);
})();
