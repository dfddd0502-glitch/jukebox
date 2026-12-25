{
const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem("jb." + k)); return v === null ? d : v; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem("jb." + k, JSON.stringify(v)); } catch (e) {} };

/* ---------- 圖示（自己畫的） ---------- */
const I = {
  home: "M12 3l9 8v10h-6v-6H9v6H3V11z", search: "M10.500 3a7.500 7.500 0 1 0 4.600 13.400L20 21.300l1.400-1.400-4.900-4.900A7.500 7.500 0 0 0 10.500 3zm0 2.200a5.300 5.300 0 1 1 0 10.600 5.300 5.300 0 0 1 0-10.600z", lib: "M3 4h3v16H3zm5 0h3v16H8zm5.200.8l2.900-.8L21 19.200l-2.900.8z",
  play: "M7 3.500l13.500 8.500L7 20.500z", pause: "M6 4h4.200v16H6zm7.800 0H18v16h-4.200z", next: "M16.500 4h3v16h-3zM4 4l11.500 8L4 20z", prev: "M4.500 4h3v16h-3zM20 4v16L8.500 12z",
  shuf: "M17 3l5 4-5 4V8.200h-2.300l-2.600 3.500-1.600-2.100L13.500 5.800H17zM2 5.800h5.500l9 12H17V15l5 4-5 4v-2.800h-1.700l-9-12H2zm0 12h4.300l2.500-3.400 1.600 2.100-2.800 3.700H2z",
  rep: "M7 5h9V2l5 4.200-5 4.200V7.400H7A2.600 2.600 0 0 0 4.400 10v2H2v-2a5 5 0 0 1 5-5zm10 14H8v3l-5-4.200 5-4.200v3h9a2.600 2.600 0 0 0 2.600-2.600v-2H22v2a5 5 0 0 1-5 5z",
  heart: "M12 21S3 15.200 3 8.900A4.900 4.900 0 0 1 12 6.200 4.900 4.900 0 0 1 21 8.900C21 15.200 12 21 12 21z", more: "M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
  down: "M4 8l8 8 8-8-1.800-1.800L12 12.400 5.800 6.200z", back: "M15.500 4l-8 8 8 8 1.800-1.800L11.100 12l6.200-6.200z", list: "M3 5h18v2.400H3zm0 5.800h18v2.400H3zM3 16.600h11V19H3z", radio: "M12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM7.800 7.800L6.300 6.300a8 8 0 0 0 0 11.400l1.500-1.500a6 6 0 0 1 0-8.400zm8.400 0a6 6 0 0 1 0 8.400l1.500 1.500a8 8 0 0 0 0-11.400z",
  set: "M4 7h9.200a3 3 0 0 0 5.600 0H20V5h-1.200a3 3 0 0 0-5.600 0H4zm0 12h1.200a3 3 0 0 0 5.600 0H20v-2h-9.200a3 3 0 0 0-5.600 0H4zm0-6h12v-2H4z", add: "M10.800 4h2.400v6.800H20v2.400h-6.800V20h-2.400v-6.800H4v-2.400h6.800z", moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"
};
const svg = n => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + I[n] + '"/></svg>';
const TAPE = '<svg viewBox="0 0 100 62" aria-hidden="true"><rect width="100" height="62" rx="6" fill="#221e1b"/><rect x="7" y="6" width="86" height="40" rx="3" fill="#fffefb"/><rect x="18" y="19" width="64" height="20" rx="10" fill="#221e1b"/><circle cx="31" cy="29" r="7" fill="#f4efe8"/><circle cx="69" cy="29" r="7" fill="#f4efe8"/><circle cx="31" cy="29" r="3" fill="#221e1b"/><circle cx="69" cy="29" r="3" fill="#221e1b"/><path d="M27 62l4-10h38l4 10z" fill="#3b342f"/></svg>';
[["down", "down"], ["qBtn", "list"], ["heart", "heart"], ["shuf", "shuf"], ["prev", "prev"], ["pp", "play"], ["next", "next"], ["rep", "rep"]].forEach(([a, b]) => { $(a).innerHTML = svg(b); });
[["home", "首頁"], ["search", "搜尋"], ["lib", "音樂庫"]].forEach(([i, t], n) => { $("nav").children[n].innerHTML = svg(i) + "<span>" + t + "</span>"; });

/* ---------- 歌曲資料 ---------- */
const S = {};
const song = (r, from) => S[r[3]] || (S[r[3]] = {id: r[3], t: r[0], a: r[1], d: r[2], from});
const L = {hip: SONGS.hip.map(r => song(r, "hip")), old: SONGS.old.map(r => song(r, "old")), simHip: SONGS.simHip.map(r => song(r, "hip")), simOld: SONGS.simOld.map(r => song(r, "old"))};
const COLOR = {hip: "#ffcf1a", old: "#f8684d", liked: "#ff9ab0", files: "#8fd3a8", simHip: "#f0a92b", simOld: "#e88a6f"};
const TITLE = {hip: "Hip hop", old: "經典台國語老歌", liked: "按讚的歌", files: "我的檔案", simHip: "跟 Hip hop 類似", simOld: "跟老歌類似"};
let key = get("key", ""), liked = get("liked", []), recent = get("recent", []);
const found = get("found", {}), bad = get("bad", {});
let files = [];                 // 手機裡匯入的音樂
const fileOf = s => s.file || files.find(f => f.song === s.id);
const vids = s => (s.v || []).concat(VIDEOS[s.id] || [], found[s.id] || []).filter((v, i, a) => !bad[v] && a.indexOf(v) === i);
const can = s => !!fileOf(s) || vids(s).length > 0 || (!!key && !s.v && !found[s.id]);
const songsOf = k => k === "liked" ? liked.map(i => S[i]).filter(Boolean) : k === "files" ? files.map(f => S[f.song] || S["f:" + f.key]).filter(Boolean) : L[k] || [];
const mixUp = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => a.filter((s, i) => a.indexOf(s) === i);

/* ---------- 小元件 ---------- */
let tId; const toast = t => { $("toast").textContent = t; $("toast").classList.add("show"); clearTimeout(tId); tId = setTimeout(() => $("toast").classList.remove("show"), 3200); };
const cover = (s, big) => {
  const c = el("span", "cov"); c.style.setProperty("--c", COLOR[s.from] || "#cbb8a6"); c.textContent = s.t.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 1);
  const v = !fileOf(s) && vids(s)[0];
  if (v) { const i = new Image(); i.alt = ""; i.loading = "lazy"; i.src = "https://i.ytimg.com/vi/" + v + "/" + (big ? "hqdefault" : "mqdefault") + ".jpg"; i.onerror = () => i.remove(); c.append(i); }
  return c;
};
const plCover = k => { const c = el("span", "cov"); c.style.setProperty("--c", COLOR[k]); c.innerHTML = k === "liked" ? svg("heart") : TAPE; return c; };
const row = (s, list, name, tap) => {
  const r = el("div", "row" + (can(s) ? "" : " off")), g = el("button", "go"), x = el("span", "tx"), m = el("button", "more"), sm = el("small");
  r.dataset.id = s.id;
  if (fileOf(s)) sm.append(el("span", "tag", "可關螢幕"));
  sm.append(s.a || "我的檔案"); x.append(el("b", "", s.t), sm); g.append(cover(s), x);
  g.addEventListener("click", tap || (() => start(list, s, name)));
  m.innerHTML = svg("more"); m.setAttribute("aria-label", s.t + " 的更多選項"); m.addEventListener("click", () => menu(s));
  r.append(g, m); return r;
};
const card = (cov, t, sub, fn) => { const b = el("button", "card"); b.append(cov, el("b", "", t), el("small", "", sub)); b.addEventListener("click", fn); return b; };
const rail = (title, cards) => { if (!cards.length) return []; const d = el("div", "rail"); d.append(...cards); return [el("h2", "", title), d]; };
const sheet = (...nodes) => { $("dlg").replaceChildren(...nodes); if (!$("dlg").open) $("dlg").showModal(); };
const item = (icon, t, fn) => { const b = el("button", "it"); b.innerHTML = svg(icon); b.append(t); b.addEventListener("click", () => { $("dlg").close(); fn(); }); return b; };
const btn = (t, fn, no) => { const b = el("button", "btn" + (no ? " no" : ""), t); b.addEventListener("click", fn); return b; };
$("dlg").addEventListener("click", e => { if (e.target === $("dlg")) $("dlg").close(); });

const menu = s => sheet(el("h2", "", s.t), el("p", "", s.a || ""),
  item("heart", liked.includes(s.id) ? "取消按讚" : "加到按讚的歌", () => like(s)),
  item("list", "加到播放佇列", () => { if (at < 0) return start([s], s, "佇列"); queue.splice(at + 1, 0, s); toast("下一首會播〈" + s.t + "〉"); }),
  item("radio", "播類似的歌", () => radio(s)),
  ...(s.file ? [item("down", "從 app 移除這個檔案", () => dropFile(s.file))] : []));
const like = s => { liked = liked.includes(s.id) ? liked.filter(i => i !== s.id) : [s.id].concat(liked); put("liked", liked); toast(liked.includes(s.id) ? "已加到按讚的歌" : "已取消按讚"); paint(); if (location.hash === "#list-liked") render(); };

/* ---------- 頁面 ---------- */
const go = h => { location.hash = h; };
const gear = () => { const b = el("button"); b.innerHTML = svg("set"); b.setAttribute("aria-label", "設定"); b.addEventListener("click", keySheet); return b; };
const needBox = list => {
  const n = uniq(list), ok = n.filter(can).length; if (key || ok === n.length || !n.length) return [];
  const b = el("button", "box", "現在有 " + ok + "/" + n.length + " 首能播"); b.append(el("small", "", "設定免費的 YouTube 金鑰，其他的歌點了會自動找影片")); b.addEventListener("click", keySheet); return [b];
};
const pages = {
  home() {
    const h = new Date().getHours(), top = el("div", "head"); top.append(el("h1", "", h < 5 ? "夜深了" : h < 11 ? "早安" : h < 18 ? "午安" : "晚安"), gear());
    const q = el("div", "quick");
    ["hip", "old", "liked"].forEach(k => { const a = el("a"); a.href = "#list-" + k; a.append(plCover(k), TITLE[k]); q.append(a); });
    const all = el("button"), c = el("span", "cov"); c.style.setProperty("--c", "#7cc4ff"); c.innerHTML = svg("shuf"); all.append(c, "全部隨機播放"); all.addEventListener("click", () => { shuffle = true; put("shuffle", true); start(L.hip.concat(L.old), null, "全部隨機"); }); q.append(all);
    const songCard = (s, list, name) => card(cover(s, true), s.t, s.a, () => start(list, s, name));
    const rec = recent.map(i => S[i]).filter(Boolean).slice(0, 12), mixes = ["7iL6o9tox1zgHpKUfh9vuC", "6ced8uqNnUpfYQTkaYgMD1", "7J1uxwnxfQLu4APicE5Rnj", "49escgLQOKMPWjjLWAFhxr", "7lQ8MOhq6IN2w8EYcFNSUk", "7z2M7DsEjZjwXBkWG3zd21"].map(i => S[i]);
    return [top, q, ...rail("最近播放", rec.map(s => songCard(s, rec, "最近播放"))), ...rail("歌曲電台", mixes.map(s => card(cover(s, true), s.t + " 電台", "一直播類似的歌", () => radio(s)))),
      ...rail("老歌迷可能會喜歡", L.simOld.map(s => songCard(s, L.simOld, TITLE.simOld))), ...rail("Hip hop 迷可能會喜歡", L.simHip.map(s => songCard(s, L.simHip, TITLE.simHip)))];
  },
  search() {
    const q = el("input"); q.id = "q"; q.type = "search"; q.placeholder = "想聽什麼？"; q.autocomplete = "off"; q.setAttribute("aria-label", "搜尋歌名或歌手");
    const out = el("div"); let wait;
    const names = {}; L.hip.concat(L.old).forEach(s => s.a.split(", ").forEach(a => { names[a] = (names[a] || 0) + 1; }));
    const top = Object.entries(names).sort((a, b) => b[1] - a[1]).slice(0, 12), pal = ["#ffcf1a", "#f8684d", "#7cc4ff", "#8fd3a8", "#ff9ab0", "#d9b6ff"];
    const show = () => {
      const w = q.value.trim().toLowerCase(); clearTimeout(wait);
      if (!w) { const t = el("div", "tiles"); top.forEach(([a, n], i) => { const x = el("a", "", a); x.href = "#artist-" + encodeURIComponent(a); x.style.setProperty("--c", pal[i % 6]); x.append(el("small", "", n + " 首")); t.append(x); }); return out.replaceChildren(el("h2", "", "依歌手瀏覽"), t); }
      const hit = Object.values(S).filter(s => !s.v && (s.t + " " + s.a).toLowerCase().includes(w)).slice(0, 60);
      out.replaceChildren(...(hit.length ? [el("h2", "", "你的歌"), ...hit.map(s => row(s, hit, "搜尋結果"))] : [el("p", "empty", "你的歌單裡沒有「" + q.value.trim() + "」。" + (key ? "" : "設定 YouTube 金鑰後，可以搜尋任何歌。"))]));
      if (key) wait = setTimeout(async () => { try { const more = await online(q.value.trim()); if (q.value.trim().toLowerCase() === w && more.length) { out.append(el("h2", "", "YouTube 上的歌"), ...more.map(s => row(s, more, "搜尋結果"))); mark(); } } catch (e) { toast(why(e)); } }, 700);
      mark();
    };
    q.addEventListener("input", show); show(); return [el("h1", "", "搜尋"), q, out];
  },
  library() {
    const top = el("div", "head"); top.append(el("h1", "", "音樂庫"), gear());
    const line = k => { const r = el("div", "row"), a = el("a", "go"), x = el("span", "tx"); a.href = "#list-" + k; x.append(el("b", "", TITLE[k]), el("small", "", songsOf(k).length + " 首")); a.append(plCover(k), x); r.append(a); return r; };
    const m = el("button", "box", "關螢幕也能聽"); m.append(el("small", "", "匯入手機裡的音樂檔，鎖定畫面也能播")); m.addEventListener("click", offSheet);
    return [top, m, ...["liked", "hip", "old", "files", "simHip", "simOld"].map(line)];
  }
};
const listPage = (list, title, color, cov, kind) => {
  const h = el("div", "hero"), b = el("button", "back"); h.style.setProperty("--c", color); b.innerHTML = svg("back"); b.setAttribute("aria-label", "返回"); b.addEventListener("click", () => history.length > 1 ? history.back() : go("library"));
  const secs = list.reduce((n, s) => n + sec(s.d), 0); h.append(b, cov, el("h1", "", title), el("p", "", list.length + " 首" + (secs ? "・約 " + (secs >= 3600 ? Math.floor(secs / 3600) + " 小時 " : "") + Math.round(secs % 3600 / 60) + " 分鐘" : "")));
  const a = el("div", "acts"), sh = el("button", shuffle ? "on" : ""), p = el("button", "play"); sh.innerHTML = svg("shuf"); sh.setAttribute("aria-label", "隨機播放"); p.innerHTML = svg("play"); p.setAttribute("aria-label", "播放" + title);
  sh.addEventListener("click", () => { setShuffle(!shuffle); sh.classList.toggle("on", shuffle); }); p.addEventListener("click", () => start(list, null, title));
  if (kind === "files") { const add = el("button"); add.innerHTML = svg("add"); add.setAttribute("aria-label", "匯入音樂檔"); add.addEventListener("click", () => $("pick").click()); a.append(add); }
  a.append(sh, el("span"), p);
  const none = kind === "files" ? "還沒有檔案。按上面的 + 匯入手機裡的音樂，這些歌關螢幕也能聽。" : "還沒有歌。按愛心就會出現在這裡。";
  return [h, a, ...(kind === "files" ? [] : needBox(list)), ...(list.length ? list.map(s => row(s, list, title)) : [el("p", "empty", none)])];
};
const render = () => {
  const h = location.hash.slice(1) || "home"; let n;
  if (h.startsWith("list-") && TITLE[h.slice(5)]) { const k = h.slice(5); n = listPage(songsOf(k), TITLE[k], COLOR[k], plCover(k), k); }
  else if (h.startsWith("artist-")) { const a = decodeURIComponent(h.slice(7)), l = uniq(L.hip.concat(L.old, L.simHip, L.simOld)).filter(s => s.a.split(", ").includes(a)); n = listPage(l, a, COLOR[(l[0] || {}).from] || COLOR.hip, l[0] ? cover(l[0], true) : plCover("hip")); }
  else n = (pages[h] || pages.home)();
  $("view").replaceChildren(...n); window.scrollTo(0, 0);
  const tab = h.startsWith("list-") || h === "library" ? 2 : h.startsWith("artist-") || h === "search" ? 1 : 0;
  [...$("nav").children].forEach((x, i) => i === tab ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current")); mark();
};
const mark = () => document.querySelectorAll("#view .row").forEach(r => r.classList.toggle("on", !!now && r.dataset.id === now.id));

/* ---------- 播放 ---------- */
let queue = [], at = -1, now = null, source = "", engine = "", mixing = false, busy = 0, cur = "", shuffle = get("shuffle", false), repeat = get("repeat", 0);
const audio = new Audio(); audio.preload = "auto"; let blobUrl = "";
let yt = null;
const ready = new Promise(done => {
  window.onYouTubeIframeAPIReady = () => { const p = new YT.Player("yt", {width: "100%", height: "100%", playerVars: {playsinline: 1, rel: 0, origin: location.origin}, events: {
    onReady: () => { yt = p; done(p); },
    onStateChange: e => {
      if (engine !== "yt") return;
      const P = YT.PlayerState; playing(e.data === P.PLAYING || e.data === 3);
      if (e.data === P.PLAYING && mixing && p.getVideoData) { const d = p.getVideoData(); if (d && d.title) { $("nT").textContent = d.title; $("nA").textContent = d.author || ""; } }
      if (e.data === P.ENDED && !mixing) ended();
    },
    onError: () => { if (engine !== "yt") return; if (mixing) { mixing = false; toast("這個電台放不了，改播推薦的歌"); return start(now && now.from === "old" ? L.simOld : L.simHip, null, "類似的歌"); } bad[cur] = 1; put("bad", bad); play(1); }
  }}); };
  const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => toast("連不到 YouTube，檢查一下網路"); document.head.append(s);
});
const playing = on => { $("pp").innerHTML = svg(on ? "pause" : "play"); if ("mediaSession" in navigator && engine === "file") navigator.mediaSession.playbackState = on ? "playing" : "paused"; };
const isOn = () => engine === "file" ? !audio.paused : !!(yt && yt.getPlayerState && yt.getPlayerState() === 1);
const mode = m => { $("player").className = m + " " + (engine === "file" ? "file" : "video"); document.body.className = m === "mini" ? "mini " + (engine === "file" ? "file" : "video") : ""; };
const isFull = () => $("player").classList.contains("full");
const open = () => { if (!isFull()) { history.pushState({full: 1}, ""); mode("full"); } };
const paint = () => {
  if (!now) return;
  $("nT").textContent = now.t; $("nA").textContent = now.a || "我的檔案"; $("from").textContent = source; $("heart").classList.toggle("on", liked.includes(now.id));
  $("shuf").classList.toggle("on", shuffle); $("rep").classList.toggle("on", repeat > 0); $("rep").setAttribute("aria-label", ["重複播放：關", "重複整份清單", "重複這首"][repeat]);
  $("player").style.setProperty("--c", (COLOR[now.from] || "#8c7a68") + "88"); $("art").replaceChildren(cover(now, true));
  $("tip").textContent = engine === "file" ? "這首可以關螢幕聽" : "YouTube 影片要留在畫面上才會播"; document.title = now.t + "｜我的點唱機"; mark();
};
const start = (list, first, name) => {
  list = uniq(list); if (!list.length) return toast("這裡還沒有歌");
  source = name || ""; mixing = false;
  if (shuffle) { queue = mixUp(list.filter(s => s !== first)); if (first) queue.unshift(first); at = 0; } else { queue = list.slice(); at = first ? queue.indexOf(first) : 0; }
  play(1, !!first);
};
const play = async (dir, asked) => {
  const s = queue[at], me = ++busy; if (!s) return;
  const f = fileOf(s); mixing = false;
  if (f) {
    if (yt && engine === "yt") yt.stopVideo(); engine = "file"; now = s; const was = isFull(); mode(was ? "full" : "mini"); if (!was && asked) open(); paint(); note(s);
    if (blobUrl) URL.revokeObjectURL(blobUrl); blobUrl = URL.createObjectURL(f.blob); audio.src = blobUrl;
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({title: s.t, artist: s.a || "", album: source, artwork: [{src: "icon.png", sizes: "512x512", type: "image/png"}]});
    return audio.play().catch(() => playing(false));
  }
  if (document.hidden && engine === "file") return skip(dir);          // 關著螢幕時只接能播的檔案
  let v = vids(s);
  if (!v.length && key && !s.v && !found[s.id]) {
    toast("正在找〈" + s.t + "〉的影片…");
    try { found[s.id] = await lookup(s); put("found", found); } catch (e) { return toast(why(e)); }
    if (me !== busy) return; v = vids(s);
  }
  if (!v.length) { if (asked && !key) return keySheet(); toast("〈" + s.t + "〉不能在這裡播，跳下一首"); return skip(dir); }
  audio.pause(); engine = "yt"; now = s; cur = v[0]; const was = isFull(); mode(was ? "full" : "mini"); if (!was && asked) open(); paint(); note(s);
  const p = yt || await ready; if (me === busy) p.loadVideoById(cur);
};
const note = s => { if (s.v) return; recent = [s.id].concat(recent.filter(i => i !== s.id)).slice(0, 20); put("recent", recent); };
const skip = d => {
  d = d || 1;
  for (let n = 0; n < queue.length; n++) {
    at += d;
    if (at < 0) at = queue.length - 1;
    if (at >= queue.length) {
      if (repeat) at = 0;
      else if (!document.hidden) { const more = mixUp((now && now.from === "old" ? L.simOld : L.simHip).filter(s => !queue.includes(s) && can(s))); if (!more.length) { at = 0; } else { queue = queue.concat(more); toast("清單播完了，接著播類似的歌"); } }
      else at = 0;
    }
    const s = queue[at];
    if (document.hidden && engine === "file" ? fileOf(s) : can(s)) return play(d);
  }
  toast("這份清單沒有能播的歌");
};
const ended = () => { if (repeat === 2) return play(1); skip(1); };
const setShuffle = on => { shuffle = on; put("shuffle", on); if (queue.length) { const c = queue[at], rest = queue.filter((s, i) => i !== at); if (on) { queue = [c].concat(mixUp(rest)); at = 0; } } toast(on ? "隨機播放：開" : "隨機播放：關"); paint(); };
const radio = async s => {
  const me = ++busy; let v = vids(s);
  if (!v.length && key && !found[s.id] && !s.v) { try { found[s.id] = await lookup(s); put("found", found); } catch (e) { return toast(why(e)); } v = vids(s); }
  if (me !== busy) return; if (!v.length) return key ? toast("這首找不到類似的歌") : keySheet();
  audio.pause(); engine = "yt"; now = s; source = s.t + " 電台"; queue = [s]; at = 0; mixing = true; cur = v[0]; mode(isFull() ? "full" : "mini"); open(); paint(); note(s);
  const p = yt || await ready; if (me === busy) p.loadPlaylist({list: "RD" + cur, listType: "playlist", index: 0});
};
const toggle = () => { if (engine === "file") audio.paused ? audio.play() : audio.pause(); else if (yt) isOn() ? yt.pauseVideo() : yt.playVideo(); };
const fwd = () => { if (mixing && yt) return yt.nextVideo(); skip(1); };
const rew = () => { if (mixing && yt) return yt.previousVideo(); if (time() > 4) return seek(0); skip(-1); };
const time = () => engine === "file" ? audio.currentTime : yt && yt.getCurrentTime ? yt.getCurrentTime() || 0 : 0;
const total = () => engine === "file" ? audio.duration || 0 : yt && yt.getDuration ? yt.getDuration() || 0 : 0;
const seek = t => { if (engine === "file") audio.currentTime = t; else if (yt) yt.seekTo(t, true); };
const mmss = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
let drag = false;
const tick = () => { const a = time(), b = total(); $("t0").textContent = mmss(drag ? $("bar").value / 1000 * b : a); $("t1").textContent = mmss(b); if (!drag) $("bar").value = b ? a / b * 1000 : 0; };
setInterval(() => { if (now && !document.hidden) tick(); }, 500);
$("bar").addEventListener("input", () => { drag = true; tick(); }); $("bar").addEventListener("change", () => { drag = false; seek($("bar").value / 1000 * total()); });
audio.addEventListener("play", () => playing(true)); audio.addEventListener("pause", () => { if (engine === "file") playing(false); }); audio.addEventListener("ended", ended);
audio.addEventListener("error", () => { if (engine === "file" && audio.src) { toast("這個檔案播不了，跳下一首"); skip(1); } });
if ("mediaSession" in navigator) [["play", () => toggle()], ["pause", () => toggle()], ["nexttrack", fwd], ["previoustrack", rew], ["seekto", e => seek(e.seekTime)]].forEach(([a, f]) => { try { navigator.mediaSession.setActionHandler(a, e => { if (engine === "file") f(e); }); } catch (e) {} });
$("pp").addEventListener("click", toggle); $("next").addEventListener("click", fwd); $("prev").addEventListener("click", rew);
$("shuf").addEventListener("click", () => setShuffle(!shuffle)); $("rep").addEventListener("click", () => { repeat = (repeat + 1) % 3; put("repeat", repeat); toast(["重複播放：關", "重複整份清單", "重複這首"][repeat]); paint(); });
$("heart").addEventListener("click", () => like(now)); $("sim").addEventListener("click", () => radio(now)); $("tt").addEventListener("click", open); $("art").addEventListener("click", open);
$("down").addEventListener("click", () => history.back());
window.addEventListener("popstate", () => { if (isFull()) mode("mini"); });
$("qBtn").addEventListener("click", () => { const up = mixing ? [] : queue.slice(at + 1).filter(can).slice(0, 30); sheet(el("h2", "", "接下來"), ...(up.length ? up.map(s => row(s, queue, source, () => { at = queue.indexOf(s); $("dlg").close(); play(1); })) : [el("p", "", mixing ? "電台會一直播類似的歌。" : "後面沒有歌了，播完會接類似的歌。")])); });

/* ---------- YouTube 官方搜尋 ---------- */
const sec = t => { const p = String(t || "").split(":"); return p.length === 2 ? p[0] * 60 + +p[1] : 0; };
const iso = t => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(t) || []; return (m[1] || 0) * 3600 + (m[2] || 0) * 60 + +(m[3] || 0); };
const api = async (path, q) => { const r = await fetch("https://www.googleapis.com/youtube/v3/" + path + "?" + new URLSearchParams(Object.assign({key}, q))), o = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error("api"); e.why = ((((o.error || {}).errors || [])[0]) || {}).reason; throw e; } return o; };
const why = e => ({quotaExceeded: "今天自動找歌的次數用完了，明天會恢復", keyInvalid: "金鑰不對，到設定重貼一次", badRequest: "金鑰不對，到設定重貼一次", accessNotConfigured: "這組金鑰還沒啟用 YouTube Data API"}[e.why] || "暫時找不到，等一下再試");
const ask = (q, n) => api("search", {part: "snippet", type: "video", maxResults: n, regionCode: "TW", videoEmbeddable: "true", videoSyndicated: "true", q});
const lookup = async s => {
  const o = await ask(s.t.replace(/ - .*(Remaster|國).*$/i, "") + " " + s.a.split(", ").slice(0, 2).join(" "), 8), list = (o.items || []).map(i => i.id && i.id.videoId).filter(Boolean);
  if (!list.length) return [];
  const d = await api("videos", {part: "contentDetails", id: list.join(",")}), len = {}; (d.items || []).forEach(i => { len[i.id] = iso(i.contentDetails.duration); });
  const goal = sec(s.d), rank = v => (Math.abs((len[v] || 1e5) - goal) <= 45 ? 0 : 1000) + list.indexOf(v);   // 長度最接近原曲的優先，避開整張合輯
  return list.filter(v => (len[v] || 0) < goal * 2.2).sort((a, b) => rank(a) - rank(b)).slice(0, 4);
};
const plain = t => { const x = document.createElement("textarea"); x.innerHTML = String(t).replace(/</g, "&lt;"); return x.value; };
const online = async q => ((await ask(q, 12)).items || []).filter(i => i.id && i.id.videoId).map(i => { const id = "y:" + i.id.videoId; return S[id] || (S[id] = {id, t: plain(i.snippet.title), a: plain(i.snippet.channelTitle), d: "", v: [i.id.videoId]}); });
const keySheet = () => {
  const steps = el("ol"); [["打開 ", "YouTube Data API v3", "https://console.cloud.google.com/apis/library/youtube.googleapis.com", "，按「啟用」"], ["到 ", "憑證頁", "https://console.cloud.google.com/apis/credentials", "，按「建立憑證」→「API 金鑰」"], ["複製金鑰，貼到下面", "", "", ""]].forEach(([a, t, u, b]) => { const li = el("li", "", a); if (t) { const x = el("a", "", t); x.href = u; x.target = "_blank"; x.rel = "noopener"; li.append(x, b); } steps.append(li); });
  const inp = el("input"), msg = el("p"); inp.type = "password"; inp.id = "key"; inp.value = key; inp.placeholder = "貼上金鑰"; inp.autocomplete = "off"; inp.setAttribute("aria-label", "YouTube 金鑰"); msg.setAttribute("role", "status"); msg.style.marginTop = "8px";
  sheet(el("h2", "", "讓每首歌都能播"), el("p", "", "貼上免費的 YouTube 金鑰，沒有影片的歌會自動找，也能搜尋任何歌。金鑰只存在這支手機裡。"), steps, inp, msg,
    btn("儲存", async () => { const old = key; key = inp.value.trim(); if (!key) { put("key", ""); $("dlg").close(); return render(); } msg.textContent = "檢查中…"; try { await api("videos", {part: "id", id: "5qm8PH4xAss"}); put("key", key); $("dlg").close(); render(); toast("設定好了，每首歌都會自動找"); } catch (e) { msg.textContent = why(e); key = old; } }), btn("關閉", () => $("dlg").close(), true));
};

/* ---------- 手機裡的音樂檔（關螢幕也能播） ---------- */
const db = new Promise((ok, no) => { const r = indexedDB.open("jukebox", 1); r.onupgradeneeded = () => r.result.createObjectStore("files", {keyPath: "key", autoIncrement: true}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
db.catch(() => {});
const store = async (m, f) => { const d = await db; return new Promise((ok, no) => { const r = f(d.transaction("files", m).objectStore("files")); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
const norm = t => t.toLowerCase().normalize("NFKC").replace(/\(.*?\)|\[.*?\]|【.*?】| - .*$/g, "").replace(/[^\p{L}\p{N}]/gu, "");
const match = name => { const n = name.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, ""); const c = uniq(L.hip.concat(L.old, L.simHip, L.simOld)).filter(s => norm(s.t).length > 1 && n.includes(norm(s.t))); c.sort((a, b) => (b.a.split(", ").some(x => n.includes(norm(x))) - a.a.split(", ").some(x => n.includes(norm(x)))) || norm(b.t).length - norm(a.t).length); return c[0]; };
const loadFiles = async () => {
  try { files = await store("readonly", s => s.getAll()); } catch (e) { files = []; }
  files.forEach(f => { if (!f.song) S["f:" + f.key] = {id: "f:" + f.key, t: f.title, a: f.artist, d: "", file: f}; });
};
const importFiles = async list => {
  let n = 0, m = 0;
  for (const f of list) {
    const base = f.name.replace(/\.[^.]+$/, "").replace(/^\s*\d{1,3}[\s._-]+/, ""), p = base.split(/\s+-\s+/), hit = match(base);
    try { await store("readwrite", s => s.add({title: hit ? hit.t : p[1] || p[0], artist: hit ? hit.a : p[1] ? p[0] : "", song: hit ? hit.id : "", blob: f})); n++; if (hit) m++; } catch (e) { toast("手機空間不夠，有些檔案沒存進來"); break; }
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  await loadFiles(); if (n) toast("匯入 " + n + " 首" + (m ? "，其中 " + m + " 首對到你的歌單" : "")); if (location.hash === "#list-files") render(); else go("list-files");
};
const dropFile = async f => { await store("readwrite", s => s.delete(f.key)); delete S["f:" + f.key]; await loadFiles(); render(); toast("已移除"); };
$("pick").addEventListener("change", e => { const l = [...e.target.files]; e.target.value = ""; if (l.length) importFiles(l); });
const offSheet = () => {
  const p = el("p"); p.append(el("b", "", "你自己的音樂檔"), "：匯入 MP3 之類的檔案，關螢幕、鎖定畫面都能播，也能在鎖定畫面切歌。檔名對得上歌單的歌，會自動改用你的檔案播。");
  const y = el("p"); y.append(el("b", "", "YouTube 的歌"), "：YouTube 規定影片要留在畫面上，關螢幕就會停。");
  sheet(el("h2", "", "關螢幕也能聽"), p, y, btn("匯入音樂檔", () => { $("dlg").close(); $("pick").click(); }), btn("關閉", () => $("dlg").close(), true));
};

window.addEventListener("hashchange", render);
render(); loadFiles().then(() => { if (files.length) render(); });
}
