{
const $ = id => document.getElementById(id);
const SIDE = {hip: "A", old: "B", all: "A+B"};
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem("jb." + k)); return v === null ? d : v; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem("jb." + k, JSON.stringify(v)); } catch (e) {} };
const st = {tab: get("tab", "hip"), view: "mine", q: "", shuffle: get("shuffle", false)};
if (!SIDE[st.tab]) st.tab = "hip";
let key = get("key", "");
const found = get("found", {});   // 自動找到的影片：歌曲代碼 -> [影片代碼…]
const bad = get("bad", {});       // 不能在這裡播的影片代碼 -> 1

const pool = (tab, view) => {
  const m = view === "mine";
  if (tab === "all") return m ? SONGS.hip.concat(SONGS.old) : SONGS.simHip.concat(SONGS.simOld);
  return m ? SONGS[tab] : SONGS[tab === "hip" ? "simHip" : "simOld"];
};
const ids = s => (VIDEOS[s[3]] || []).concat(found[s[3]] || []).filter(v => !bad[v]);
const can = s => ids(s).length > 0 || (key && !(found[s[3]] && !ids(s).length));

// 播放順序
let queue = [], at = -1, mixing = false, busy = 0;
const mixUp = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const line = first => {
  let list = pool(st.tab, st.view);
  if (st.shuffle) {
    const seen = {}; list = mixUp(list.filter(s => !seen[s[3]] && (seen[s[3]] = 1)));
    if (first) list = [first].concat(list.filter(s => s[3] !== first[3]));
    queue = list; at = 0;
  } else { queue = list; at = first ? Math.max(0, list.indexOf(first)) : 0; }
};

const say = t => { $("msg").textContent = t || ""; };
const label = (t, a) => { $("nowT").textContent = t; $("nowA").textContent = a; document.title = t + "｜我的點唱機"; };
const mark = () => { const c = !mixing && queue[at]; document.querySelectorAll("#list li").forEach(li => li.classList.toggle("on", !!c && li.dataset.id === c[3])); };
const icon = on => $("ppI").setAttribute("d", on ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 3l14 9-14 9z");

// YouTube 播放器
let yt = null, want = null, cur = "";
const ready = new Promise(done => {
  window.onYouTubeIframeAPIReady = () => {
    const p = new YT.Player("yt", {width: "100%", height: "100%", playerVars: {playsinline: 1, rel: 0, origin: location.origin}, events: {
      onReady: () => { yt = p; done(p); },
      onStateChange: e => {
        if (e.data === YT.PlayerState.PLAYING) {
          icon(true); say("");
          const d = p.getVideoData ? p.getVideoData() : null;
          if (mixing && d && d.title) label(d.title, d.author || "");
        }
        if (e.data === YT.PlayerState.PAUSED) icon(false);
        if (e.data === YT.PlayerState.ENDED) { icon(false); if (!mixing) step(1); }
      },
      onError: () => failed()
    }});
  };
  const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api";
  s.onerror = () => say("連不到 YouTube，檢查一下網路。");
  document.head.append(s);
});

// 用 YouTube 官方搜尋找影片，只找能在外部網站和台灣播放的
const sec = t => { const [m, s] = t.split(":"); return m * 60 + +s; };
const len = t => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(t) || []; return (m[1] || 0) * 3600 + (m[2] || 0) * 60 + +(m[3] || 0); };
const api = async (path, q) => {
  const r = await fetch("https://www.googleapis.com/youtube/v3/" + path + "?" + new URLSearchParams(Object.assign({key}, q)));
  const o = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error("api"); e.why = ((((o.error || {}).errors || [])[0]) || {}).reason || String(r.status); throw e; }
  return o;
};
const lookup = async s => {
  const o = await api("search", {part: "snippet", type: "video", maxResults: 8, regionCode: "TW", videoEmbeddable: "true", videoSyndicated: "true", q: s[0].replace(/ - .*(Remaster|國).*$/i, "") + " " + s[1].split(", ").slice(0, 2).join(" ")});
  const list = (o.items || []).map(i => i.id && i.id.videoId).filter(Boolean);
  if (!list.length) return [];
  // 長度跟原曲越接近的排越前面，避免放到整張合輯
  const d = await api("videos", {part: "contentDetails", id: list.join(",")});
  const L = {}; (d.items || []).forEach(i => { L[i.id] = len(i.contentDetails.duration); });
  const goal = sec(s[2]), rank = v => (Math.abs((L[v] || 1e5) - goal) <= 45 ? 0 : 1000) + list.indexOf(v);
  return list.filter(v => (L[v] || 0) < goal * 2.2).sort((a, b) => rank(a) - rank(b)).slice(0, 4);
};
const reason = e => ({quotaExceeded: "今天自動找歌的次數用完了，明天會恢復。", keyInvalid: "YouTube 金鑰不對，到右上角設定重貼一次。", badRequest: "YouTube 金鑰不對，到右上角設定重貼一次。", accessNotConfigured: "這組金鑰還沒啟用 YouTube Data API。"}[e.why] || "暫時找不到影片，等一下再試。");

const play = async (dir, asked) => {
  const s = queue[at], me = ++busy;
  mixing = false; $("mix").setAttribute("aria-pressed", "false");
  label(s[0], s[1]); mark();
  let v = ids(s);
  if (!v.length && key && !found[s[3]]) {
    say("正在找影片…");
    try { found[s[3]] = await lookup(s); put("found", found); }
    catch (e) { if (me === busy) say(reason(e)); return; }
    if (me !== busy) return;
    v = ids(s); draw();
  }
  if (!v.length) {
    if (asked && !key) { say("這首還沒有影片。"); $("dlg").showModal(); return; }
    say("〈" + s[0] + "〉不能在這裡播，跳下一首。");
    return step(dir || 1);
  }
  cur = v[0]; $("ph").hidden = true;
  const p = yt || await ready;
  if (me === busy) p.loadVideoById(cur);
};
const failed = () => {
  if (mixing) { say("這個電台放不了，改播推薦的歌。"); st.view = "sim"; draw(); line(null); return step(0); }
  bad[cur] = 1; put("bad", bad);
  play(1, false);
};
const step = d => {
  if (!queue.length) line(null);
  for (let n = 0; n < queue.length; n++) {
    at += d || (n ? 1 : 0);
    if (at >= queue.length) { if (st.shuffle) line(null); else at = 0; }
    if (at < 0) at = queue.length - 1;
    if (can(queue[at])) return play(d || 1, false);
  }
  say("這份清單還沒有能播的歌。");
};
// 類似的歌：用 YouTube 的合輯電台，在同一個播放器裡一直播下去
const radio = async s => {
  const me = ++busy;
  let v = ids(s);
  if (!v.length && key && !found[s[3]]) { say("正在找類似的歌…"); try { found[s[3]] = await lookup(s); put("found", found); } catch (e) { return say(reason(e)); } v = ids(s); }
  if (me !== busy) return;
  if (!v.length) { if (!key) return $("dlg").showModal(); return say("這首找不到類似的歌。"); }
  $("ph").hidden = true;
  const p = yt || await ready;
  if (me !== busy) return;
  const i = queue.indexOf(s); if (i >= 0) at = i; else line(s);
  mixing = true; $("mix").setAttribute("aria-pressed", "true"); mark();
  label(s[0], s[1]); say("接著會一直播類似的歌");
  cur = v[0];
  p.loadPlaylist({list: "RD" + cur, listType: "playlist", index: 0});
};

const row = (s, i) => {
  const li = document.createElement("li"), g = document.createElement("button"), r = document.createElement("button");
  li.dataset.id = s[3]; li.classList.toggle("off", !can(s)); g.className = "go"; r.className = "r";
  const n = document.createElement("span"), box = document.createElement("span"), t = document.createElement("b"), w = document.createElement("small"), d = document.createElement("time");
  n.className = "n"; n.textContent = i + 1; t.textContent = s[0]; w.textContent = s[1]; d.textContent = s[2];
  box.append(t, w); g.append(n, box, d);
  g.addEventListener("click", () => { line(s); play(1, true); });
  r.setAttribute("aria-label", "播跟「" + s[0] + "」類似的歌"); r.innerHTML = $("mix").innerHTML;
  r.addEventListener("click", () => radio(s));
  li.append(g, r); return li;
};
const draw = () => {
  document.body.dataset.tab = st.tab;
  document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === st.tab));
  document.querySelectorAll("#seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === st.view));
  $("side").textContent = SIDE[st.tab]; $("side").style.fontSize = st.tab === "all" ? "12px" : "";
  $("shuf").setAttribute("aria-pressed", st.shuffle);
  const p = pool(st.tab, st.view), q = st.q.trim().toLowerCase(), ok = p.filter(can).length;
  $("note").textContent = st.view === "mine" ? "共 " + p.length + " 首。點歌名直接播，右邊的電波會播類似的歌。" : p.length + " 首 Spotify 推薦、你的歌單裡還沒有的歌。";
  $("need").hidden = !!key || ok === p.length;
  $("need").textContent = "現在有 " + ok + "/" + p.length + " 首能播。設定 YouTube 金鑰，其他的會自動找 ›";
  const hit = p.map((s, i) => [s, i]).filter(([s]) => !q || (s[0] + " " + s[1]).toLowerCase().includes(q));
  $("list").replaceChildren(...hit.map(([s, i]) => row(s, i)));
  $("none").hidden = hit.length > 0; mark();
};

$("tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { st.tab = b.dataset.t; put("tab", st.tab); draw(); } });
$("seg").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { st.view = b.dataset.v; draw(); } });
$("q").addEventListener("input", e => { st.q = e.target.value; draw(); });
$("shuf").addEventListener("click", () => {
  st.shuffle = !st.shuffle; put("shuffle", st.shuffle); $("shuf").setAttribute("aria-pressed", st.shuffle);
  const on = queue[at]; if (on) line(on); else if (st.shuffle) { line(null); at = -1; step(1); }
  say(st.shuffle ? "隨機播放：開" : "照順序播放");
});
$("next").addEventListener("click", () => { if (mixing && yt) return yt.nextVideo(); step(1); });
$("prev").addEventListener("click", () => { if (mixing && yt) return yt.previousVideo(); step(-1); });
$("pp").addEventListener("click", () => {
  if (!yt || !cur) { line(null); at = -1; return step(1); }
  yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo();
});
$("mix").addEventListener("click", () => { if (mixing) { step(1); } else if (queue[at]) radio(queue[at]); else { st.view = "sim"; draw(); } });
const open = () => { $("key").value = key; $("kMsg").textContent = ""; $("dlg").showModal(); };
$("set").addEventListener("click", open); $("need").addEventListener("click", open);
$("kX").addEventListener("click", () => $("dlg").close());
$("kOk").addEventListener("click", async () => {
  const old = key; key = $("key").value.trim();
  if (!key) { put("key", ""); draw(); return $("dlg").close(); }
  $("kMsg").textContent = "檢查中…";
  try { await api("videos", {part: "id", id: "5qm8PH4xAss"}); put("key", key); draw(); $("dlg").close(); say("設定好了，點任何一首都會自動找。"); }
  catch (e) { $("kMsg").textContent = reason(e); key = old; }
});
draw();
}
