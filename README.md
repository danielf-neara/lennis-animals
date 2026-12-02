# Lenni & Arlo's Animal Adventures

Animal app for Lenni (5) and Arlo. Home page has two big picture buttons (they can't read yet): 🔍🐾 **Animal Explorer** (64 animals) and 🎲 **Game Time**. Every screen has a ⬅️ back arrow. Repo and URL are still `lennis-animals`. Each tile plays the animal's sound. After the sound, big icon buttons appear: 🛏️ Sleep, 🍎 Food, 🍼 Baby, 🏠 Home, ⭐ Wow. Each shows and reads out one fact. Plain `index.html` + `animals.js` + `games.js`, no build step.

- **Games:** 🎲 Game Time opens 4 groups, each a big picture tile (spoken when tapped). 21 games in `games.js`, 5 rounds each with stars and 🎉:
  - 📖 **Words:** 🔤 Starts with… · 🎵 Rhyme time · 🔡 Spell it (tap letters, ghost letters to copy) · ✏️ Trace the letter (finger tracing, 70% coverage passes, scribbling is rejected)
  - 🔢 **Numbers:** 🖐️ How many? · 👂 Find the number (1-20) · ➕ Adding up · ➖ Take away · ⚖️ More or less?
  - 🐾 **Animals:** 🔊 Who makes this sound? · 🏠 Where do I live? · 🌙 Awake at night? · 🥕 Plants or meat? · 🍼 Whose baby? · 🌑 Shadow match
  - 🧠 **Thinking:** 🃏 Memory match · 🐘 Big or small? · 🤔 Odd one out · 🔁 What comes next? · 🐛 Life cycles · 🎨 Find the colour
  - Driven by `TAGS` (habitat, day/night, diet, size), `HABITATS`, `RHYMES`, `SPELL_WORDS`, `TRACE_LETTERS`, `COLOURS` and `LIFE_CYCLES` in `animals.js`. `null` leaves an animal out of a game when the answer isn't clear-cut. `HABITATS[...].near` stops look-alike habitats (forest vs Aussie bush) being used as wrong answers for each other
  - After every tap the game says "Yes!" or "No!" and then the answer about the animal that was tapped ("No! Frogs eat bugs…", then "Try again!"). Lines come from `gameSayings()` and `GAME_LINES` in `animals.js`
  - Sound-alike animals (`ALIKE` in `games.js`) are never offered together in the sound game
- **Pictures:** Apple/system emoji, plus hand-drawn SVGs for animals with no emoji (stingray, lemur, springbok, kookaburra, wombat, platypus, emu, echidna)
- **Animal sounds:** `sounds/<id>.mp3`. 28 are real Wikimedia Commons recordings (trimmed, levelled; see `credits.html`). 13 are ElevenLabs AI sound effects. The 5 newest silent animals (butterfly, ladybird, snail, crab, echidna) have no sound file yet, so the device voice says their line
- **Narration:** every spoken line is a recorded file, because iPads mute the built-in device voice when the silent switch is on. Sleep facts for the original 52 animals: ElevenLabs "Alice" (`voice/<id>.mp3`). Everything else is the free macOS "Karen" voice: food/baby/home/wow (`voice/<id>-eats|baby|home|fun.mp3`), the new animals' sleep facts, game lines (`voice/game-*.mp3`) and quiet animals' sound lines (`voice/<id>-say.mp3`). To swap Karen for Alice later: `node tools/make-audio.cjs --voice Alice --more --force` (needs ~12,000 ElevenLabs characters)
- **Regenerate audio:** `node tools/make-audio.cjs --help` style flags are documented at the top of `tools/make-audio.cjs`. API key lives in `~/.elevenlabs-key` (never commit it). `audio-manifest.js` lists which files exist
- **Print as a book:** button at the bottom prints one animal per A4 page (cover + 64 pages), including all the facts
- **Add an animal:** add an entry to `ANIMALS` and a matching entry to `MORE` in `animals.js`, then run `node tools/make-audio.cjs --voice Alice --sfx`
- **Check cost first:** add `--dry-run` to any command to see files and character count without spending credits. Free tier is 10,000 characters a month; the food/baby/home/wow facts for all animals are about 12,000 on their own

Sleep facts were written from general knowledge and simplified for a 5 year old. Key ones: upside-down jellyfish sleep-like state (Nath et al., Current Biology, 2017); dolphins' half-brain sleep; fat-tailed dwarf lemur hibernation; sea otters holding hands.

## Offline mode
- `sw.js` saves the whole app on the iPad the first time it opens online (~42 MB, 1,400+ files). After that it works with no internet. The font is bundled in `fonts/` for the same reason
- Code and pages are fetched fresh when online (4 second timeout, then the saved copy). Sounds, voices and the font always play from the saved copy
- **Updates:** each file is saved under a fingerprint. When the app opens online it checks for a new `sw.js`, downloads only changed files in the background, and the new version is used the *next* time the app is opened. If the download fails part-way, it keeps the old version and retries next time
- **Every commit** runs `tools/build-offline.cjs` (git hook in `.githooks/`, enabled with `git config core.hooksPath .githooks`) to refresh the file list in `sw.js`. On a new machine, run that `git config` once. Check by hand: `node tools/build-offline.cjs --check`
- **On the iPad:** bottom of Animal Explorer shows "✅ Saved for offline (version …)" once everything is saved

