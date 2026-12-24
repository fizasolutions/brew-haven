# Brew Haven — Cafe Story

A premium cafe management game for mobile browsers. Landscape, tap-to-play,
no install, no server. Everything runs from one HTML file plus a folder of art.

- **Live build:** https://claude.ai/artifact/Hc7xXRiCQryg4A8treHjYB
- **Design canvas:** https://claude.ai/artifact/SjoDfDTtsouwwmbc8UiqNA
- **Art production brief:** https://claude.ai/artifact/A8RXiuixmNDaC8HFfssQse

---

## 1. Run it

No build step. No npm install. Just a local web server, because the game
loads images and browsers block that from `file://`.

**macOS / Linux**

    cd ~/Documents/brew-haven
    python3 -m http.server 8080

**Windows (PowerShell)**

    cd $HOME\Documents\brew-haven
    python -m http.server 8080

Then open <http://localhost:8080> in Chrome.

To test as a phone: press `F12`, click the phone icon (top-left of DevTools),
pick **iPhone 14 Pro**, and rotate to landscape.

Stop the server with `Ctrl+C`.

---

## 2. Folder structure

    brew-haven/
      index.html        the entire game — markup, CSS, JavaScript, all in one file
      art/              98 baked PNG/JPG sprites and backgrounds
      docs/             your notes, prompts, reference images
      README.md
      .gitignore

### Inside `art/`

| Prefix | What it is |
|---|---|
| `floor_*.jpg` | the four location backgrounds (harbour, river, uptown, airport) |
| `counter_*.jpg/png` | the brew-counter wall and front panel |
| `title_bg.jpg` | title screen |
| `ic_*.png` | drink and food icons (32px in game) |
| `c0x` `s0x` `w0x` | customers — seated, standing, walking (3 heads x 6 outfits) |
| `d_*.png` | decor you unlock (plant, clock, rug, lamp, vase, shelf, …) |
| `waiter*.png` `barista.png` | staff |
| `sack1..5.png` | coffee sacks in the back room |

---

## 3. Where things live in `index.html`

Open the file and search for these:

| Search for | What you can change |
|---|---|
| `var DRINKS=` | the menu — name, price, prep steps, unlock cost |
| `var UPG=` | upgrades and their prices |
| `var DECOR=` | decor items, prices, cozy points |
| `var MISS=` | missions |
| `var LOCBG=` | the four locations and their background images |
| `function scoreAt` | how Gold / Silver / Bronze / Ruined are scored |
| `cs.speed=` | how fast the brew marker moves |
| `rent=40+day*10` | daily rent |
| `target:8` | day-one customer goal (+2 per day, caps at 16) |
| `var HEART=` | the latte-art path |
| `SKEY=` | localStorage save key — change it to wipe all saves |

---

## 4. Put it on GitHub (free, keeps your history)

1. Make an account: <https://github.com/signup>
2. Install Git: <https://git-scm.com/downloads>
3. Make an empty repo named `brew-haven`: <https://github.com/new>
   — do **not** tick "Add a README".
4. In your terminal:

        cd ~/Documents/brew-haven
        git init
        git add .
        git commit -m "Brew Haven: playable build with full art"
        git branch -M main
        git remote add origin https://github.com/YOUR-USERNAME/brew-haven.git
        git push -u origin main

From then on, after every change:

        git add .
        git commit -m "what you changed"
        git push

---

## 5. Give it a real URL (free)

### Option A — GitHub Pages (simplest)
In your repo: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
Two minutes later it is live at `https://YOUR-USERNAME.github.io/brew-haven/`.

### Option B — Netlify Drop (no Git needed)
Go to <https://app.netlify.com/drop> and drag the `brew-haven` folder onto the page.
You get a URL instantly. Free plan, custom domain supported.

### Option C — Cloudflare Pages
<https://pages.cloudflare.com> — connect the GitHub repo, build command empty,
output directory `/`. Fastest in Pakistan and the US.

---

## 6. Turn it into an installable app

The game is already a web app. To make it installable on a phone home screen
you need two files next to `index.html`:

- `manifest.json` — name, icons, `"display": "fullscreen"`, `"orientation": "landscape"`
- `sw.js` — a service worker that caches `index.html` and `art/` for offline play

Ask Claude for both when you are ready; they are about 40 lines together.

For the Play Store, wrap the same URL with **Bubblewrap**:
<https://github.com/GoogleChromeLabs/bubblewrap>

---

## 7. Making more art

The full style bible, prompt templates and quality gate live in the
**Art production brief** linked at the top. The short version — every Gemini
prompt must say:

- ONE object only, nothing else in frame
- transparent or pure white background, **no drop shadow**
- thin, even, warm-brown outlines — do not thicken them
- for characters: flat wide neck cut at the frame edge, no nose, dot eyes
- for icons: simplified, readable at 32 pixels

---

## 8. Known gaps / roadmap

- [ ] More customer heads (3 of 8 done)
- [ ] `manifest.json` + service worker for offline and install
- [ ] Balance pass: money rate, Gold difficulty, unlock prices
- [ ] Sound settings (separate music and SFX sliders)
- [ ] More locations beyond the current four
- [ ] Daily login reward / streak
