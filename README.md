# Fighter Arena — Student Starter

A minimal 2-player versus game skeleton for the PF 101 OOP capstone.

## How to run

### Browser (full game)

1. Open this folder in VS Code
2. **Double-click `index.html`** — or right-click → Open with Live Server / your browser
3. Play:
   - **Player 1 (Melee):** A / D move · F attack
   - **Player 2 (Ranged):** ← / → move · L attack
   - **R** restart match

No dev server required. Scripts load in order with regular `<script>` tags (not ES modules).

### Console (midterm demo)

```bash
npm run demo
```

## Project structure

```
student-starter/
├── index.html          ← open this in a browser
├── console-demo.js     ← midterm console test (Node)
├── css/style.css
├── images/             ← character art (one PNG each)
│   ├── melee-fighter.png   ← Fantasy Warrior idle frame
│   └── ranged-fighter.png  ← Martial Hero idle frame
└── js/                 ← one class per file, loaded in order
    ├── entity.js
    ├── fighter.js
    ├── melee-fighter.js
    ├── ranged-fighter.js
    ├── arena.js
    ├── game.js
    ├── ui.js
    └── main.js         ← must be last
```

**Important:** If you add a new `.js` file, add a `<script>` tag in `index.html` in the right order (base classes before subclasses, `main.js` last).

## OOP pillars in this starter

| Class | Pillar |
|---|---|
| `Entity` | Classes & objects |
| `Fighter` | Encapsulation (`#health`, `#attackCooldownUntil`) |
| `MeleeFighter` / `RangedFighter` | Inheritance + polymorphism (`attack()`) — each has its own `spritePath` |
| `Game` | Composition — owns fighters and arena |

## Character images

Each fighter subclass sets a `spritePath` (e.g. `images/melee-fighter.png`). The HTML `<img>` tag shows the art; `ui.js` moves the div and flips the character when `fighter.facing` changes.

These PNGs are **one idle frame** cut from the Canvas Fighters Arena sprite sheets — not the full animated sheet. Students only swap image files. Full sprite-sheet animation (frame-by-frame) is a stretch goal later, not required for the starter.

## Attack & hit animations

When the player presses attack, `beginAttackAttempt(now)` runs first — that plays the swing/shoot animation and starts cooldown. Damage only applies if the opponent is in range. When hit, `takeDamage()` calls `playHit(now)`. Each frame, `ui.js` toggles CSS classes (`attacking`, `hit`); the motion lives in `style.css` (`@keyframes`). No animation libraries needed.

## Your job this term

This starter **runs**, but it is not a final submission. You must:

1. Push the project to **your own** GitHub repo
2. Add features from `../capstone-brief-fighter-arena.md` (jump, polish, etc.)
3. Make meaningful **commits** each week
4. Customize fighters, styling, and UI
5. Write your own README with OOP design notes

## Controls reference

| Player | Left | Right | Attack |
|---|---|---|---|
| P1 | A | D | F |
| P2 | ← | → | L |
