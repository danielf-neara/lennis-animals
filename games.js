// Lenni & Arlo's Animal Adventures: learning games. Loaded after the main script in index.html, and uses its
// pic(), playFile(), voiceOr(), stopAll(), wait() and playId.
//
// Most games are "pick the right one": a question, then 2-4 big choices. Each game's make() returns
// one round; the shared engine draws it, plays the question, and handles right / wrong taps.
// Memory match has its own screen.

const ROUNDS = 5;
const gameEl = document.getElementById("game");
const rand = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => arr.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

// Spoken lines: recorded file first, device voice if it's missing
const line = key => voiceOr(`voice/game-${key}.mp3`, GAME_LINES[key]);
const animalLine = a => voiceOr(`voice/game-${a.id}.mp3`, gameNarration(a));
const playSound = a => playFile(`sounds/${a.id}.mp3`);
// Per-animal answers ("Frogs eat bugs...", "Owls are awake at night."): voice/<file>.mp3
const SAYINGS = Object.fromEntries(ANIMALS.flatMap(gameSayings).map(j => [j.file, j.text]));
const saying = file => voiceOr(`voice/${file}.mp3`, SAYINGS[file]);
// Run steps one after another, stopping if something else starts playing
async function seq(...steps) {
  const me = playId;
  for (const step of steps) { if (me !== playId) return; await step(); }
}

const withSound = () => ANIMALS.filter(a => hasSound.has(a.id) && !a.silent);
// Animals that sound alike are never offered together in the sound game
const ALIKE = [["dog", "wolf", "fox"], ["bear", "polarbear", "panda"], ["horse", "zebra", "donkey"],
               ["rooster", "chick"], ["sheep", "goat"], ["lion", "tiger"], ["seal", "otter"]];
const alike = (x, y) => x === y || ALIKE.some(g => g.includes(x) && g.includes(y));
const near = (h1, h2) => h1 === h2 || HABITATS[h1].near.includes(h2);

// Pick an answer not used yet this game, plus wrong answers that pass `okWrong`
function pickRound(q, rights, wrongs, nWrong, okTogether = (x, y) => x.id !== y.id) {
  const fresh = rights.filter(a => !q.used.has(a.id));
  const answer = rand(fresh.length ? fresh : rights);
  q.used.add(answer.id);
  const picks = [answer];
  for (const a of shuffle(wrongs)) {
    if (picks.length > nWrong) break;
    if (picks.every(p => okTogether(p, a))) picks.push(a);
  }
  return { answer, choices: shuffle(picks) };
}

// Two-way questions take turns (night, day, night...), starting with a random one
const alternate = (q, two) => { q.flip = q.flip ?? Math.round(Math.random()); return two[(q.round + q.flip) % 2]; };

const r_sound = a => seq(() => animalLine(a), () => playSound(a));

const animalChoice = a => ({ id: a.id, bg: a.colour, label: a.name,
  html: `<div class="pic">${pic(a)}</div><div class="name">${a.name}</div>` });
const bigIcon = ic => `<div class="bigic">${ic}</div>`;

// ---- The games ----
const GAMES = [
  { id: "sound", ic: "🔊", name: "Who makes this sound?", bg: "#ffe1a8",
    ok: () => withSound().length >= 3,
    make(q) {
      const pool = withSound();
      const { answer, choices } = pickRound(q, pool, pool, 2, (x, y) => !alike(x.id, y.id));
      return {
        title: "Who makes this sound?", answer: answer.id, choices: choices.map(animalChoice),
        ask: () => seq(() => playSound(answer), () => line("ask")),
        // Wrong: "No! It's a koala!" + the koala's sound, then the right sound again
        explain: a => r_sound(a), retry: () => seq(() => line("again"), () => playSound(answer)),
        praise: () => seq(() => line("yes"), () => animalLine(answer))
      };
    } },

  { id: "home", ic: "🏠", name: "Where do I live?", bg: "#d4efd0",
    make(q) {
      const hs = Object.keys(HABITATS).filter(h => h !== q.lastHab);
      const h = rand(hs); q.lastHab = h;
      const { answer, choices } = pickRound(q,
        ANIMALS.filter(a => a.habitat === h),
        ANIMALS.filter(a => a.habitat && !near(a.habitat, h)), 2,
        (x, y) => x.id !== y.id && x.habitat !== y.habitat);
      return {
        title: `Who lives ${HABITATS[h].where}?`, big: bigIcon(HABITATS[h].ic),
        answer: answer.id, choices: choices.map(animalChoice),
        ask: () => line(`home-${h}`), explain: a => saying(`${a.id}-home-a`)
      };
    } },

  { id: "night", ic: "🌙", name: "Awake at night?", bg: "#c9cdf5",
    make(q) {
      const when = alternate(q, ["night", "day"]);
      const { answer, choices } = pickRound(q,
        ANIMALS.filter(a => a.awake === when),
        ANIMALS.filter(a => a.awake && a.awake !== when), 2);
      return {
        title: when === "night" ? "Who is awake at night?" : "Who is awake in the daytime?",
        big: bigIcon(when === "night" ? "🌙" : "☀️"), dark: when === "night",
        answer: answer.id, choices: choices.map(animalChoice),
        ask: () => line(when), explain: a => saying(`${a.id}-awake`)
      };
    } },

  { id: "count", ic: "🖐️", name: "How many?", bg: "#fff0a8",
    make(q) {
      q.nums = q.nums || shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const n = q.nums[q.round];
      const a = rand(ANIMALS.filter(x => !x.svg)); // emoji only: they stay crisp when small
      const opts = new Set([n]);
      while (opts.size < 3) { const m = n + rand([-3, -2, -1, 1, 2, 3]); if (m >= 1 && m <= 10) opts.add(m); }
      return {
        title: "How many can you count?",
        big: `<div class="count">${Array.from({ length: n }, () => `<span>${pic(a)}</span>`).join("")}</div>`,
        answer: String(n), choiceClass: "nums",
        choices: shuffle([...opts]).map(m => ({ id: String(m), bg: "#fff", label: String(m), html: `<div class="num">${m}</div>` })),
        ask: () => line("count"),
        // Count along: each picture lights up as its number is said
        praise: () => seq(() => line("yes"), () => countAlong(n), () => line("welldone")),
        wrong: () => seq(() => line("no"), () => line("countwrong"), () => countAlong(n), () => line("findnum"))
      };
    } },

  { id: "add", ic: "➕", name: "Adding up", bg: "#c4e3f5",
    make(q) {
      // 5 sums that get a little harder each round: totals 2-3, 4-5, 6-7, 8-9, then 10
      if (!q.sums) {
        const all = [];
        for (let x = 1; x < 10; x++) for (let y = 1; x + y <= 10; y++) all.push([x, y]);
        q.sums = [[2, 3], [4, 5], [6, 7], [8, 9], [10, 10]].map(([lo, hi]) => rand(all.filter(([x, y]) => x + y >= lo && x + y <= hi)));
      }
      const [x, y] = q.sums[q.round], n = x + y;
      const a = rand(ANIMALS.filter(z => !z.svg));
      const group = k => `<div class="addside"><div class="count">${Array.from({ length: k }, () => `<span>${pic(a)}</span>`).join("")}</div><div class="addnum">${k}</div></div>`;
      const opts = new Set([n]);
      while (opts.size < 3) { const m = n + rand([-2, -1, 1, 2]); if (m >= 1 && m <= 10) opts.add(m); }
      return {
        title: `What is ${x} + ${y}?`,
        big: `<div class="sum">${group(x)}<div class="op">+</div>${group(y)}<div class="op">=</div><div class="op q">?</div></div>`,
        answer: String(n), choiceClass: "nums",
        choices: shuffle([...opts]).map(m => ({ id: String(m), bg: "#fff", label: String(m), html: `<div class="num">${m}</div>` })),
        ask: () => line(`plus-${x}-${y}`),
        // Right or wrong, count every animal on both sides, then say the sum
        praise: () => seq(() => line("yes"), () => countAlong(n), () => line(`sum-${x}-${y}`)),
        wrong: () => seq(() => line("no"), () => line("countall"), () => countAlong(n), () => line(`sum-${x}-${y}`), () => line("findnum")),
        onRight: () => { const qm = gameEl.querySelector(".op.q"); if (qm) { qm.textContent = n; qm.classList.add("got"); } }
      };
    } },

  { id: "memory", ic: "🃏", name: "Memory match", bg: "#ffd6e6",
    ok: () => withSound().length >= 6, start: startMemory },

  { id: "diet", ic: "🥕", name: "Plants or meat?", bg: "#d8f0c0",
    make(q) {
      const what = alternate(q, ["plants", "animals"]);
      const { answer, choices } = pickRound(q,
        ANIMALS.filter(a => a.diet === what),
        ANIMALS.filter(a => a.diet && a.diet !== what && a.diet !== "both"), 2);
      return {
        title: what === "plants" ? "Who eats plants?" : "Who eats other animals?",
        big: bigIcon(what === "plants" ? "🥬" : "🍖"),
        answer: answer.id, choices: choices.map(animalChoice),
        ask: () => line(what), explain: a => saying(`${a.id}-eats-a`)
      };
    } },

  { id: "letter", ic: "🔤", name: "Starts with…", bg: "#d6e4ff",
    make(q) {
      const first = a => a.name[0].toUpperCase();
      const { answer, choices } = pickRound(q, ANIMALS, ANIMALS, 2, (x, y) => first(x) !== first(y));
      const L = first(answer);
      return {
        title: `Which animal starts with ${L}?`, big: `<div class="bigletter">${L}${L.toLowerCase()}</div>`,
        answer: answer.id,
        choices: choices.map(a => ({ ...animalChoice(a),
          html: `<div class="pic">${pic(a)}</div><div class="name"><span class="first">${a.name[0]}</span>${a.name.slice(1)}</div>` })),
        ask: () => line(`letter-${L}`), explain: a => saying(`${a.id}-letter`)
      };
    } },

  { id: "size", ic: "🐘", name: "Big or small?", bg: "#e6dccd",
    make(q) {
      const sized = ANIMALS.filter(a => a.size);
      const big = alternate(q, ["bigger", "smaller"]);
      let x, y;
      do { x = rand(sized); y = rand(sized); } while (Math.abs(x.size - y.size) < 2 || q.used.has(x.id + y.id));
      q.used.add(x.id + y.id);
      const answer = (big === "bigger") === (x.size > y.size) ? x : y;
      return {
        title: big === "bigger" ? "Who is bigger?" : "Who is smaller?",
        big: bigIcon(big === "bigger" ? "⬆️" : "⬇️"),
        answer: answer.id, choices: shuffle([x, y]).map(animalChoice),
        ask: () => line(big),
        explain: a => seq(() => saying(`${a.id}-size`), () => saying(`${(a === x ? y : x).id}-size`))
      };
    } },

  { id: "odd", ic: "🤔", name: "Odd one out", bg: "#ffd2c4",
    make(q) {
      const hs = Object.keys(HABITATS).filter(h => ANIMALS.filter(a => a.habitat === h).length >= 3 && h !== q.lastHab);
      const h = rand(hs); q.lastHab = h;
      const same = shuffle(ANIMALS.filter(a => a.habitat === h)).slice(0, 3);
      const odd = rand(ANIMALS.filter(a => a.habitat && !near(a.habitat, h) && !q.used.has(a.id)));
      q.used.add(odd.id);
      return {
        title: "Which one doesn't belong?", answer: odd.id, choiceClass: "four",
        choices: shuffle([...same, odd]).map(animalChoice),
        ask: () => line("odd"), explain: a => saying(`${a.id}-home-a`),
        praise: () => seq(() => line("yes"), () => line(`odd-${h}`), () => saying(`${odd.id}-home-a`))
      };
    } },
];

async function countAlong(n) {
  const spans = gameEl.querySelectorAll(".count span:not(.gone)"), me = playId;
  spans.forEach(sp => sp.classList.remove("lit"));
  for (let i = 0; i < n; i++) {
    if (me !== playId) return;
    spans[i].classList.add("lit");
    await line(`num-${i + 1}`);
  }
}

// ---- Menu: 4 groups, each with its games ----
const GROUPS = [
  { id: "words",    ic: "📖", name: "Words",    bg: "#d6e4ff", games: ["letter", "rhyme", "spell", "trace"] },
  { id: "numbers",  ic: "🔢", name: "Numbers",  bg: "#fff0a8", games: ["count", "findnum", "add", "take", "compare"] },
  { id: "animals",  ic: "🐾", name: "Animals",  bg: "#d4efd0", games: ["sound", "home", "night", "diet", "baby", "shadow"] },
  { id: "thinking", ic: "🧠", name: "Thinking", bg: "#ffd6e6", games: ["memory", "size", "odd", "pattern", "lifecycle", "colour"] },
];
const groupOf = g => GROUPS.find(gr => gr.games.includes(g.id));
const gameById = id => GAMES.find(g => g.id === id);
let curGroup = null;

function menuHtml(back, title, tiles) {
  return `<button class="round back-btn" id="gBack" aria-label="Back">⬅️</button>
    <h2>${title}</h2>
    <div class="menu">${tiles.map(t => `
      <button class="tile" data-pick="${t.id}" style="background:${t.bg}" aria-label="${t.name}">
        <div class="pic">${t.ic}</div><div class="name">${t.name}</div>
      </button>`).join("")}</div>`;
}
function openMenu() {
  stopAll(); quiz = null; curGroup = null;
  gameEl.classList.add("open"); gameEl.classList.remove("dark");
  gameEl.innerHTML = menuHtml(true, "🎲 Game Time", GROUPS);
  gameEl.querySelector("#gBack").onclick = closeGame;
  gameEl.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => {
    const gr = GROUPS.find(x => x.id === b.dataset.pick);
    openGroup(gr);
    line(`group-${gr.id}`);
  });
}
function openGroup(gr) {
  stopAll(); quiz = null; curGroup = gr;
  gameEl.classList.add("open"); gameEl.classList.remove("dark");
  gameEl.innerHTML = menuHtml(true, `${gr.ic} ${gr.name}`, gr.games.map(gameById).filter(g => g && (!g.ok || g.ok())));
  gameEl.querySelector("#gBack").onclick = openMenu;
  gameEl.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => startGame(gameById(b.dataset.pick)));
}
function closeGame() {
  quiz = null;
  gameEl.classList.remove("open", "dark");
  stopAll();
}
function startGame(g) {
  quiz = null; curGroup = groupOf(g);
  gameEl.classList.remove("dark");
  if (g.start) return g.start(g);
  quiz = { game: g, round: 0, used: new Set() };
  quizRound();
}
const backToGroup = () => curGroup ? openGroup(curGroup) : openMenu();
// In a game, the back arrow goes to the games menu; in the menu, it goes home
const topBtns = `<button class="round back-btn" id="gMenu" aria-label="Back to games">⬅️</button>`;
function bindTop() {
  gameEl.querySelector("#gMenu").onclick = backToGroup;
}
function starsHtml(n, total = ROUNDS) {
  return Array.from({ length: total }, (_, i) =>
    i < n ? `<span class="${i === n - 1 ? "on" : ""}">⭐</span>` : `<span class="off">⭐</span>`).join("");
}

// ---- Shared "pick the right one" engine ----
let quiz = null;

function quizRound() {
  if (quiz.round >= ROUNDS) return finishGame(quiz.game);
  const r = quiz.game.make(quiz);
  quiz.cur = r; quiz.locked = false;
  gameEl.classList.toggle("dark", !!r.dark);
  gameEl.innerHTML = `${topBtns}
    <h2>${r.title}</h2>
    <div class="stars">${starsHtml(quiz.round)}</div>
    <div class="ask">${r.big || ""}<button class="listen" id="listen" aria-label="Hear it again">🔊</button></div>
    <div class="choices ${r.choiceClass || ""}">${r.choices.map(c => `
      <button class="tile" data-id="${c.id}" style="background:${c.bg}" aria-label="${c.label}">${c.html}</button>`).join("")}</div>`;
  bindTop();
  gameEl.querySelector("#listen").onclick = () => ask(r.ask);
  gameEl.querySelectorAll(".choices .tile").forEach(t => t.onclick = () => choose(t));
  if (r.onShow) r.onShow();
  ask(r.ask);
}

async function ask(fn) {
  stopAll();
  const me = playId, btn = gameEl.querySelector("#listen");
  btn.classList.add("playing");
  await fn();
  if (me === playId) btn.classList.remove("playing");
}

async function choose(tile) {
  if (!quiz || quiz.locked) return;
  const r = quiz.cur;
  stopAll();
  const tapped = ANIMALS.find(a => a.id === tile.dataset.id);
  if (tile.dataset.id !== r.answer) {
    tile.classList.add("wrong");
    // "No!", what's true about the one they tapped, then try again
    const id = tile.dataset.id;
    if (r.wrong) return ask(() => r.wrong(id));
    return ask(() => seq(() => line("no"), () => r.explain(tapped, id), r.retry || (() => line("tryagain"))));
  }
  quiz.locked = true;
  const me = playId;
  tile.classList.add("right");
  gameEl.querySelectorAll(".choices .tile").forEach(t => { if (t !== tile) t.classList.add("fade"); });
  gameEl.querySelector(".stars").innerHTML = starsHtml(quiz.round + 1);
  if (r.onRight) r.onRight();
  // "Yes!" and what's true about it
  await (r.praise ? r.praise() : seq(() => line("yes"), () => r.explain(tapped, tile.dataset.id)));
  await wait(600);
  if (me !== playId || !quiz) return;
  quiz.round++;
  quizRound();
}

function finishGame(g) {
  gameEl.classList.remove("dark");
  gameEl.innerHTML = `
    <div class="party">🎉</div>
    <h2>You did it!</h2>
    <div class="stars">${starsHtml(ROUNDS)}</div>
    <div class="end-btns">
      <button class="play-btn" id="gAgain">🔁 Play again</button>
      <button class="play-btn" id="gMenu2" style="background:#fff;color:var(--ink)">🎮 More games</button>
    </div>`;
  gameEl.querySelector("#gAgain").onclick = () => startGame(g);
  gameEl.querySelector("#gMenu2").onclick = backToGroup;
  stopAll();
  line("done");
}

// ---- Memory match: flip two cards, find the pairs. Each card plays its animal sound ----
const PAIRS = 6;
function startMemory(g) {
  const animals = shuffle(withSound()).slice(0, PAIRS);
  const cards = shuffle([...animals, ...animals]);
  let open = [], found = 0, busy = false;
  gameEl.classList.remove("dark");
  gameEl.innerHTML = `${topBtns}
    <h2>Find the pairs!</h2>
    <div class="stars">${starsHtml(0, PAIRS)}</div>
    <div class="memory">${cards.map((a, i) => `
      <button class="mcard" data-i="${i}" aria-label="Card ${i + 1}">
        <span class="back">?</span><span class="front" style="background:${a.colour}">${pic(a)}</span>
      </button>`).join("")}</div>`;
  bindTop();
  stopAll();
  line("memory");
  gameEl.querySelectorAll(".mcard").forEach(el => el.onclick = async () => {
    const a = cards[+el.dataset.i];
    if (busy || el.classList.contains("up")) return;
    el.classList.add("up");
    stopAll();
    const me = playId;
    open.push(el);
    if (open.length < 2) { playSound(a); return; }
    busy = true;
    const [x, y] = open; open = [];
    const match = cards[+x.dataset.i].id === cards[+y.dataset.i].id;
    await playSound(a);
    if (me !== playId) { busy = false; if (!match) { x.classList.remove("up"); y.classList.remove("up"); } else { x.classList.add("done"); y.classList.add("done"); found++; } return; }
    if (match) {
      x.classList.add("done"); y.classList.add("done"); found++;
      gameEl.querySelector(".stars").innerHTML = starsHtml(found, PAIRS);
      await seq(() => line("yes"), () => animalLine(a));
      busy = false;
      if (found === PAIRS && me === playId) { await wait(400); finishGame(g); }
    } else {
      await wait(700);
      x.classList.remove("up"); y.classList.remove("up");
      busy = false;
    }
  });
}

// =====================================================================
// Word, number and thinking games
// =====================================================================
const emojiAnimals = () => ANIMALS.filter(a => !a.svg);
const numChoice = m => ({ id: String(m), bg: "#fff", label: String(m), html: `<div class="num">${m}</div>` });
// 3 different numbers including n, all within lo..hi
function numOptions(n, lo, hi, spread = [-2, -1, 1, 2]) {
  const opts = new Set([n]);
  let guard = 0;
  while (opts.size < 3 && guard++ < 200) { const m = n + rand(spread); if (m >= lo && m <= hi) opts.add(m); }
  for (let m = lo; opts.size < 3; m++) opts.add(m);
  return shuffle([...opts]).map(numChoice);
}
const setTitle = t => { const h = gameEl.querySelector("h2"); if (h) h.textContent = t; };

// Small drawings for the life-cycle stages that have no emoji
const LC_SVG = {
  frogspawn: `<svg viewBox="0 0 100 100"><g fill="#cfe9f7" stroke="#8fbcd4" stroke-width="2">
    ${[[30,35],[50,30],[70,38],[25,58],[45,52],[65,58],[38,74],[58,76],[78,62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}</g>
    <g fill="#222">${[[30,35],[50,30],[70,38],[25,58],[45,52],[65,58],[38,74],[58,76],[78,62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join("")}</g></svg>`,
  tadpole: `<svg viewBox="0 0 100 100"><path d="M48 50 C62 36 80 62 96 46 C82 68 64 58 50 62Z" fill="#4a5a3a"/>
    <ellipse cx="36" cy="54" rx="20" ry="16" fill="#4a5a3a"/><circle cx="30" cy="48" r="4" fill="#fff"/><circle cx="29" cy="48" r="2" fill="#111"/></svg>`,
  froglet: `<svg viewBox="0 0 100 100"><path d="M54 52 C66 44 80 58 94 50 C82 66 66 60 56 62Z" fill="#5b8a3c"/>
    <path d="M30 66 L20 82 M30 66 L28 84 M48 66 L46 84 M48 66 L58 82" stroke="#5b8a3c" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="38" cy="56" rx="22" ry="15" fill="#6aa84f"/><circle cx="28" cy="44" r="7" fill="#6aa84f"/><circle cx="44" cy="44" r="7" fill="#6aa84f"/>
    <circle cx="28" cy="43" r="3" fill="#111"/><circle cx="44" cy="43" r="3" fill="#111"/><path d="M30 60 Q37 64 44 60" stroke="#2f4f1f" stroke-width="2" fill="none"/></svg>`,
  chrysalis: `<svg viewBox="0 0 100 100"><path d="M40 8 H60" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 10 C70 24 70 70 50 92 C30 70 30 24 50 10Z" fill="#8fbf6a"/>
    <path d="M42 34 Q50 38 58 34 M40 50 Q50 54 60 50 M42 66 Q50 70 58 66" stroke="#5f8f45" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
};
const stagePic = st => st.startsWith("svg:") ? LC_SVG[st.slice(4)] : st;

GAMES.push(
  // ---- 🎵 Rhyme time: "What rhymes with cat?" Tap the hat ----
  { id: "rhyme", ic: "🎵", name: "Rhyme time", bg: "#ffe1f0",
    make(q) {
      const fresh = RHYMES.filter(r => !q.used.has(r[0]));
      const [id, word, ic] = rand(fresh.length ? fresh : RHYMES);
      q.used.add(id);
      const a = ANIMALS.find(x => x.id === id);
      const others = shuffle(RHYMES.filter(r => r[0] !== id)).slice(0, 2);
      const objChoice = ([, w, i]) => ({ id: w, bg: "#fff", label: w, html: `<div class="pic">${i}</div><div class="name">${w}</div>` });
      return {
        title: `What rhymes with ${a.name.toLowerCase()}?`,
        big: `<div class="bigic">${pic(a)}</div>`,
        answer: word, choices: shuffle([[id, word, ic], ...others]).map(objChoice),
        ask: () => line(`rhyme-${id}`),
        explain: (_, w) => line(`obj-${w}`),
        praise: () => seq(() => line("yes"), () => line(`rhymes-${id}`))
      };
    } },

  // ---- 👂 Find the number: hear "seven", tap 7 ----
  { id: "findnum", ic: "👂", name: "Find the number", bg: "#ffe7a3",
    make(q) {
      const [lo, hi] = [[1, 5], [1, 10], [1, 10], [6, 15], [10, 20]][q.round];
      let n, guard = 0;
      do { n = lo + Math.floor(Math.random() * (hi - lo + 1)); } while (q.used.has(n) && guard++ < 50);
      q.used.add(n);
      // Wrong answers close by, or the digits swapped (12 and 21 is a classic mix-up)
      const swap = n > 9 && n % 11 ? Number(String(n).split("").reverse().join("")) : null;
      const choices = numOptions(n, 1, 20, [-3, -2, -1, 1, 2, 3]);
      if (swap && swap <= 20 && !choices.some(c => c.id === String(swap))) {
        const i = choices.findIndex(c => c.id !== String(n)); choices[i] = numChoice(swap);
      }
      return {
        title: "Find the number!", big: bigIcon("👂"),
        answer: String(n), choiceClass: "nums", choices,
        ask: () => line(`find-${n}`),
        wrong: id => seq(() => line("no"), () => line(`isnum-${id}`), () => line(`find-${n}`)),
        praise: () => seq(() => line("yes"), () => line(`isnum-${n}`))
      };
    } },

  // ---- ➖ Take away: 5 ducks, 2 go away. How many are left? ----
  { id: "take", ic: "➖", name: "Take away", bg: "#ffd2c4",
    make(q) {
      const [lo, hi] = [[2, 4], [3, 5], [4, 7], [5, 9], [6, 10]][q.round];
      const x = lo + Math.floor(Math.random() * (hi - lo + 1));
      const y = 1 + Math.floor(Math.random() * (x - 1)), n = x - y;
      const a = rand(emojiAnimals());
      return {
        title: `${x} − ${y} = ?`,
        big: `<div class="count take">${Array.from({ length: x }, (_, i) => `<span class="${i >= n ? "leaving" : ""}">${pic(a)}</span>`).join("")}</div>`,
        answer: String(n), choiceClass: "nums", choices: numOptions(n, 1, 10),
        // The ones taken away walk off after a moment
        onShow: () => setTimeout(() => gameEl.querySelectorAll(".count .leaving").forEach(sp => sp.classList.add("gone")), 900),
        ask: () => line(`take-${x}-${y}`),
        praise: () => seq(() => line("yes"), () => countAlong(n), () => line(`takesum-${x}-${y}`)),
        wrong: () => seq(() => line("no"), () => line("countleft"), () => countAlong(n), () => line(`takesum-${x}-${y}`), () => line("findnum")),
        onRight: () => setTitle(`${x} − ${y} = ${n}`)
      };
    } },

  // ---- ⚖️ More or less: which side has more? ----
  { id: "compare", ic: "⚖️", name: "More or less?", bg: "#e3e3ee",
    make(q) {
      const gap = [4, 3, 2, 1, 1][q.round];
      let x, y;
      do { x = 1 + Math.floor(Math.random() * 10); y = 1 + Math.floor(Math.random() * 10); }
      while (Math.abs(x - y) < gap || (gap < 3 && Math.abs(x - y) > gap + 1));
      const which = alternate(q, ["more", "less"]);
      const a = rand(emojiAnimals());
      const side = (k, id) => ({ id, bg: a.colour, label: `${k}`,
        html: `<div class="count">${Array.from({ length: k }, () => `<span>${pic(a)}</span>`).join("")}</div><div class="sidenum">${k}</div>` });
      const answer = (which === "more") === (x > y) ? "L" : "R";
      const big = Math.max(x, y), small = Math.min(x, y);
      const fact = () => line(which === "more" ? `cmp-more-${big}-${small}` : `cmp-less-${small}-${big}`);
      return {
        title: which === "more" ? "Which side has more?" : "Which side has less?",
        answer, choiceClass: "sides", choices: [side(x, "L"), side(y, "R")],
        ask: () => line(which),
        explain: () => fact(),
        onRight: () => gameEl.querySelectorAll(".sidenum").forEach(el => el.classList.add("show"))
      };
    } },

  // ---- 🔁 What comes next? 🐶🐱🐶🐱 ... ----
  { id: "pattern", ic: "🔁", name: "What comes next?", bg: "#c9efd9",
    make(q) {
      const type = ["AB", "AB", "AAB", "ABB", "ABC"][q.round];
      const kinds = shuffle(emojiAnimals()).slice(0, 3);
      const unit = [...type].map(ch => kinds["ABC".indexOf(ch)]);
      const show = unit.length * 2 + 1;
      const seqA = Array.from({ length: show }, (_, i) => unit[i % unit.length]);
      const answer = unit[show % unit.length];
      const inUnit = [...new Set(unit)];
      const choices = [...inUnit];
      for (const k of shuffle(emojiAnimals())) { if (choices.length >= 3) break; if (!choices.includes(k)) choices.push(k); }
      return {
        title: "What comes next?",
        big: `<div class="pattern">${seqA.map(a => `<span>${pic(a)}</span>`).join("")}<span class="qbox">?</span></div>`,
        answer: answer.id, choices: shuffle(choices.slice(0, 3)).map(animalChoice),
        ask: () => line("next"),
        wrong: () => seq(() => line("no"), () => line("lookpattern"), lightPattern, () => line("tryagain")),
        praise: () => seq(() => line("yes"), () => animalLine(answer)),
        onRight: () => { const qb = gameEl.querySelector(".qbox"); qb.innerHTML = pic(answer); qb.classList.add("got"); }
      };
    } },

  // ---- 🌑 Shadow match: whose shadow is this? ----
  { id: "shadow", ic: "🌑", name: "Shadow match", bg: "#d6d0ea",
    make(q) {
      const { answer, choices } = pickRound(q, ANIMALS, ANIMALS, 2);
      return {
        title: "Whose shadow is this?",
        big: `<div class="bigpic shadow">${pic(answer)}</div>`,
        answer: answer.id, choices: choices.map(animalChoice),
        ask: () => line("shadow"),
        explain: t => animalLine(t),
        onRight: () => gameEl.querySelector(".bigpic").classList.remove("shadow")
      };
    } },

  // ---- 🍼 Whose baby? "Whose baby is called a joey?" ----
  { id: "baby", ic: "🍼", name: "Whose baby?", bg: "#fde2f0",
    make(q) {
      const withBaby = ANIMALS.filter(a => a.babyName);
      const { answer, choices } = pickRound(q, withBaby, withBaby, 2, (x, y) => x.babyName !== y.babyName);
      return {
        title: `Whose baby is called ${article(answer.babyName)}?`,
        big: `<div class="bigic">🍼</div><div class="bigword">${answer.babyName}</div>`,
        answer: answer.id, choices: choices.map(animalChoice),
        ask: () => line(`whose-${answer.babyName}`),
        explain: t => saying(`${t.id}-baby-a`)
      };
    } },

  // ---- 🎨 Find the colour ----
  { id: "colour", ic: "🎨", name: "Find the colour", bg: "#fff0a8",
    make(q) {
      const cs = Object.keys(COLOURS).filter(c => c !== q.lastCol);
      const c = rand(cs); q.lastCol = c;
      const { answer, choices } = pickRound(q,
        ANIMALS.filter(a => a.colourName === c),
        ANIMALS.filter(a => a.colourName && a.colourName !== c), 2,
        (x, y) => x.id !== y.id && x.colourName !== y.colourName);
      return {
        title: `Find the ${c} animal!`,
        big: `<div class="swatch" style="background:${COLOUR_SWATCH[c]}"></div>`,
        answer: answer.id, choices: choices.map(animalChoice),
        ask: () => line(`colour-${c.replace(/ /g, "-")}`),
        explain: t => line(`col-${t.id}`)
      };
    } },

  // ---- 🔡 Spell it: tap the letters in order ----
  { id: "spell", ic: "🔡", name: "Spell it", bg: "#d6e4ff", start: startSpell },

  // ---- ✏️ Trace the letter with a finger ----
  { id: "trace", ic: "✏️", name: "Trace the letter", bg: "#ffe1a8", start: startTrace },

  // ---- 🐛 Life cycles: put the pictures in order ----
  { id: "lifecycle", ic: "🐛", name: "Life cycles", bg: "#d8f0c0", start: startLifecycle },
);

async function lightPattern() {
  const spans = gameEl.querySelectorAll(".pattern span:not(.qbox)"), me = playId;
  for (const sp of spans) {
    if (me !== playId) return;
    sp.classList.add("lit"); await wait(380); sp.classList.remove("lit");
  }
}

// Shared frame for the games with their own screens (spell, trace, life cycles)
function frame(title, stars, total, body) {
  gameEl.innerHTML = `${topBtns}
    <h2>${title}</h2>
    <div class="stars">${starsHtml(stars, total)}</div>
    ${body}`;
  bindTop();
}

// ---- Spell it ----
function startSpell(g) {
  const words = shuffle(SPELL_WORDS).slice(0, ROUNDS);
  let round = 0;
  const next = () => {
    if (round >= words.length) return finishGame(g);
    const w = words[round], a = ANIMALS.find(x => x.id === w);
    const extra = shuffle([..."abcdefghijklmnoprstuvwy"].filter(L => !w.includes(L))).slice(0, 2);
    const tiles = shuffle([...w, ...extra]);
    let k = 0, busy = false;
    frame("Spell it!", round, ROUNDS, `
      <div class="ask"><div class="bigic">${pic(a)}</div><button class="listen" id="listen" aria-label="Hear it again">🔊</button></div>
      <div class="slots">${[...w].map((L, i) => `<div class="slot${i === 0 ? " now" : ""}" data-i="${i}"><span class="ghost">${L}</span></div>`).join("")}</div>
      <div class="letters">${tiles.map((L, i) => `<button class="letter" data-l="${L}" data-i="${i}">${L}</button>`).join("")}</div>`);
    const prompt = () => ask(() => line(`spell-${w}`));
    gameEl.querySelector("#listen").onclick = prompt;
    gameEl.querySelectorAll(".letter").forEach(b => b.onclick = async () => {
      if (busy || b.disabled) return;
      stopAll();
      if (b.dataset.l !== w[k]) {
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        return seq(() => line("no"), () => line(`findletter-${w[k]}`));
      }
      b.disabled = true; b.classList.add("used");
      const slot = gameEl.querySelector(`.slot[data-i="${k}"]`);
      slot.innerHTML = `<span class="filled">${w[k]}</span>`; slot.classList.remove("now");
      k++;
      const nextSlot = gameEl.querySelector(`.slot[data-i="${k}"]`);
      if (nextSlot) nextSlot.classList.add("now");
      if (k < w.length) return line(`say-${w[k - 1]}`);
      busy = true;
      gameEl.querySelector(".stars").innerHTML = starsHtml(round + 1, ROUNDS);
      gameEl.querySelector(".slots").classList.add("done");
      const me = playId;
      await seq(() => line(`say-${w[k - 1]}`), () => line(`spelt-${w}`), () => hasSound.has(a.id) ? playSound(a) : null);
      await wait(500);
      if (me !== playId) return;
      round++; next();
    });
    prompt();
  };
  next();
}

// ---- Trace the letter ----
// A big grey letter. Tracing along the middle of most of it counts; scribbling all over the page doesn't.
function startTrace(g) {
  const letters = shuffle(Object.keys(TRACE_LETTERS)).slice(0, ROUNDS);
  let round = 0;
  const next = async () => {
    if (round >= letters.length) return finishGame(g);
    const L = letters[round], a = ANIMALS.find(x => x.id === TRACE_LETTERS[L]);
    const size = Math.round(Math.min(window.innerWidth * 0.86, (window.innerHeight || 800) * 0.55, 440));
    frame("Trace the letter!", round, ROUNDS, `
      <div class="trace-wrap">
        <canvas class="trace" width="${size}" height="${size}" style="width:${size}px;height:${size}px"></canvas>
        <div class="trace-pic" hidden>${pic(a)}</div>
      </div>
      <div class="end-btns">
        <button class="listen" id="listen" aria-label="Hear it again">🔊</button>
        <button class="listen" id="clear" aria-label="Start again" style="background:#fff">🔄</button>
      </div>`);
    const prompt = () => ask(() => line(`trace-${L}`));
    gameEl.querySelector("#listen").onclick = prompt;
    const cv = gameEl.querySelector("canvas.trace"), ctx = cv.getContext && cv.getContext("2d");
    if (!ctx) { prompt(); return; }
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const font = `700 ${Math.round(size * 0.82)}px Fredoka, "Chalkboard SE", system-ui, sans-serif`;
    const pen = Math.max(14, size * 0.085);
    const drawLetter = (c, colour) => {
      c.font = font; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = colour;
      c.fillText(L, size / 2, size * 0.54);
    };
    // Where the letter is (sampled on a grid), and an off-screen copy of what's been drawn
    const mask = document.createElement("canvas"); mask.width = mask.height = size;
    const mctx = mask.getContext("2d"); drawLetter(mctx, "#000");
    // Two hidden copies of what's been drawn: a wide one for "how much of the letter was traced"
    // (a line down the middle of a stroke covers its full width) and a thin one for "scribbled outside"
    const ink = document.createElement("canvas"); ink.width = ink.height = size;
    const ictx = ink.getContext("2d");
    const thin = document.createElement("canvas"); thin.width = thin.height = size;
    const tctx = thin.getContext("2d");
    const wide = size * 0.2;
    const md = mctx.getImageData(0, 0, size, size).data;
    const on = [], off = [], step = 7;
    for (let y = 0; y < size; y += step) for (let x = 0; x < size; x += step) (md[(y * size + x) * 4 + 3] > 128 ? on : off).push(y * size + x);
    const reset = () => {
      ctx.clearRect(0, 0, size, size); ictx.clearRect(0, 0, size, size); tctx.clearRect(0, 0, size, size);
      drawLetter(ctx, "#e6e0f5");
    };
    reset();
    gameEl.querySelector("#clear").onclick = reset;
    for (const c of [ctx, ictx, tctx]) { c.lineCap = c.lineJoin = "round"; }
    let last = null, done = false;
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * size / (r.width || size), (e.clientY - r.top) * size / (r.height || size)]; };
    const stroke = (p, q) => {
      for (const [c, col, w] of [[ctx, "#e0566b", pen], [ictx, "#000", wide], [tctx, "#000", pen]]) {
        c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke();
      }
    };
    cv.addEventListener("pointerdown", e => { if (done) return; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); last = pt(e); stroke(last, last); });
    cv.addEventListener("pointermove", e => { if (!last || done) return; const p = pt(e); stroke(last, p); last = p; });
    const lift = async () => {
      if (!last || done) return;
      last = null;
      const wd = ictx.getImageData(0, 0, size, size).data, td = tctx.getImageData(0, 0, size, size).data;
      const inked = (d, list) => list.filter(i => d[i * 4 + 3] > 0).length / Math.max(1, list.length);
      const cover = inked(wd, on), mess = inked(td, off);
      if (mess > 0.22) { reset(); return line("messy"); }
      if (cover < 0.7) return;
      done = true;
      ctx.clearRect(0, 0, size, size); drawLetter(ctx, "#3aa856");
      gameEl.querySelector(".trace-pic").hidden = false;
      gameEl.querySelector(".stars").innerHTML = starsHtml(round + 1, ROUNDS);
      stopAll();
      const me = playId;
      await seq(() => line("yes"), () => line(`traced-${L}`), () => hasSound.has(a.id) ? playSound(a) : null);
      await wait(500);
      if (me !== playId) return;
      round++; next();
    };
    cv.addEventListener("pointerup", lift);
    cv.addEventListener("pointercancel", lift);
    prompt();
  };
  next();
}

// ---- Life cycles: tap the pictures in order, first to last ----
function startLifecycle(g) {
  const cycles = shuffle(LIFE_CYCLES).slice(0, ROUNDS);
  let round = 0;
  const next = () => {
    if (round >= cycles.length) return finishGame(g);
    const c = cycles[round];
    const order = shuffle(c.stages.map((_, i) => i));
    let k = 0, busy = false;
    frame("Put them in order!", round, ROUNDS, `
      <div class="ask"><button class="listen" id="listen" aria-label="Hear it again">🔊</button></div>
      <div class="lc-slots">${c.stages.map((_, i) => `<div class="lc-slot${i === 0 ? " now" : ""}" data-i="${i}"><span class="lc-n">${i + 1}</span></div>`).join('<span class="lc-arrow">→</span>')}</div>
      <div class="lc-cards">${order.map(i => `<button class="lc-card" data-i="${i}" aria-label="Picture">${stagePic(c.stages[i][0])}</button>`).join("")}</div>`);
    const prompt = () => ask(() => line(`lc-${c.id}`));
    gameEl.querySelector("#listen").onclick = prompt;
    gameEl.querySelectorAll(".lc-card").forEach(b => b.onclick = async () => {
      if (busy || b.disabled) return;
      stopAll();
      if (+b.dataset.i !== k) {
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        return seq(() => line("no"), () => line(k === 0 ? "lc-first" : "lc-next"));
      }
      b.disabled = true; b.classList.add("used");
      const slot = gameEl.querySelector(`.lc-slot[data-i="${k}"]`);
      slot.innerHTML = stagePic(c.stages[k][0]); slot.classList.remove("now"); slot.classList.add("filled");
      k++;
      const ns = gameEl.querySelector(`.lc-slot[data-i="${k}"]`);
      if (ns) ns.classList.add("now");
      if (k < c.stages.length) return line(`lc-${c.id}-${k - 1}`);
      busy = true;
      gameEl.querySelector(".stars").innerHTML = starsHtml(round + 1, ROUNDS);
      const me = playId;
      await seq(() => line(`lc-${c.id}-${k - 1}`), () => line(`lcdone-${c.id}`));
      await wait(500);
      if (me !== playId) return;
      round++; next();
    });
    prompt();
  };
  next();
}

document.getElementById("goGames").addEventListener("click", () => { openMenu(); line("go-games"); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && gameEl.classList.contains("open")) closeGame(); });
