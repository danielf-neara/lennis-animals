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

  { id: "count", ic: "🔢", name: "How many?", bg: "#fff0a8",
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
  const spans = gameEl.querySelectorAll(".count span"), me = playId;
  spans.forEach(sp => sp.classList.remove("lit"));
  for (let i = 0; i < n; i++) {
    if (me !== playId) return;
    spans[i].classList.add("lit");
    await line(`num-${i + 1}`);
  }
}

// ---- Menu ----
function openMenu() {
  stopAll();
  gameEl.classList.add("open"); gameEl.classList.remove("dark");
  gameEl.innerHTML = `
    <button class="round back-btn" id="gClose" aria-label="Back to home">⬅️</button>
    <h2>🎲 Game Time</h2>
    <div class="menu">${GAMES.filter(g => !g.ok || g.ok()).map(g => `
      <button class="tile" data-game="${g.id}" style="background:${g.bg}" aria-label="${g.name}">
        <div class="pic">${g.ic}</div><div class="name">${g.name}</div>
      </button>`).join("")}</div>`;
  gameEl.querySelector("#gClose").onclick = closeGame;
  gameEl.querySelectorAll("[data-game]").forEach(b => b.onclick = () => startGame(GAMES.find(g => g.id === b.dataset.game)));
}
function closeGame() {
  quiz = null;
  gameEl.classList.remove("open", "dark");
  stopAll();
}
function startGame(g) {
  quiz = null;
  if (g.start) return g.start(g);
  quiz = { game: g, round: 0, used: new Set() };
  quizRound();
}
// In a game, the back arrow goes to the games menu; in the menu, it goes home
const topBtns = `<button class="round back-btn" id="gMenu" aria-label="Back to games">⬅️</button>`;
function bindTop() {
  gameEl.querySelector("#gMenu").onclick = openMenu;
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
    if (r.wrong) return ask(r.wrong);
    return ask(() => seq(() => line("no"), () => r.explain(tapped), r.retry || (() => line("tryagain"))));
  }
  quiz.locked = true;
  const me = playId;
  tile.classList.add("right");
  gameEl.querySelectorAll(".choices .tile").forEach(t => { if (t !== tile) t.classList.add("fade"); });
  gameEl.querySelector(".stars").innerHTML = starsHtml(quiz.round + 1);
  if (r.onRight) r.onRight();
  // "Yes!" and what's true about it
  await (r.praise ? r.praise() : seq(() => line("yes"), () => r.explain(tapped)));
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
  gameEl.querySelector("#gMenu2").onclick = openMenu;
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

document.getElementById("goGames").addEventListener("click", () => { openMenu(); line("go-games"); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && gameEl.classList.contains("open")) closeGame(); });
