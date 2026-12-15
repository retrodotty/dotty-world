# `DOTTY_WORLD // REEL_01`

> **STATUS:** `UNSOLVED` · **TAPE:** `35MM / SOUND ON FILM` · **ORIGIN:** `MAPLE STREET (1954)`  
> **MISSING INTERVAL:** `02:14:00 — 02:19:00` *(05m 00s unaccounted for)*

```text
[CARRIER DETECTED — 1954 // DO NOT ADJUST THE ANTENNA]
------------------------------------------------------------
02:13:58  FRAME INTACT   — porch light on. empty chair.
02:14:00  SIGNAL LOST    — splice detected. audio continues.
02:16:12  [REDACTED]     — footsteps directly above the lens.
02:18:49  [CORRUPTED]    — "she was standing behind the curtain."
02:19:00  FRAME RESUMES  — the door is open. nobody is there.
------------------------------------------------------------
IF YOU FOUND THIS REPOSITORY BY ACCIDENT, DO NOT LEAVE THE
FEED RUNNING AFTER MIDNIGHT. LOOK TWICE AT EVERY COMMIT.
```

---

## You weren't supposed to find this reel.

This archive contains the recovered broadcast fragments of **Dotty** ([@retrodotty](https://github.com/retrodotty))—a transmission caught somewhere between **1954 Maple Street** and the modern web.

Most visitors see a quiet editorial page.  
Stay long enough, tune the shortwave dial past `81`, and the static clears:

> *"NEVER IGNORE A STRANGE NOISE IN THE ATTIC."*

### Recovered Fragments in This Repository

| File | Classification | Contents |
| :--- | :--- | :--- |
| [`CASE_FILE_001.md`](./CASE_FILE_001.md) | `OPEN / UNRESOLVED` | Incident log covering the five missing minutes (`02:14–02:19`) |
| [`app/page.tsx`](./app/page.tsx) | `BROADCAST FEED` | Live signal interface, shortwave tuner (`530–1600 KC`), and ECG trace |
| [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) | `AUTO-TRANSMIT` | Automated static relay to GitHub Pages |

---

## Signs you are tuning into the wrong frequency

1. **The frame tilts when you move your cursor.** Keep your distance from the portrait.
2. **Five minutes are missing from Reel 01.** Do not attempt to reconstruct `02:14` through `02:19`.
3. **The pulse monitor never flatlines.** Something in the archive is still breathing.

If you hear knocking upstairs while the page is open, [file a clue](https://github.com/retrodotty/retrodotty/issues/1) and close the tab immediately.

---

<details>
<summary><code>[ARCHIVIST TERMINAL // LOCAL REPLAY &amp; GITHUB PAGES DEPLOYMENT]</code></summary>

### Run the broadcast locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. (`next.config.mjs` serves at `/` in development and uses `/dotty-world` as the static export `basePath` for GitHub Pages.)

### Publish to GitHub Pages

1. Push the `main` branch to `https://github.com/retrodotty/dotty-world.git`.
2. In the GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) exports the static site to `./out` and deploys it to `https://retrodotty.github.io/dotty-world/`.

</details>
