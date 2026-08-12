# Activity: Add Multiple Characters (OOP Inheritance)

**Goal:** Extend Fighter Arena with your own character classes (Warrior, Witch, Dragon, Samurai, etc.) using **inheritance**, **encapsulation**, and **polymorphism**.

**Time:** ~45–60 minutes  
**Prerequisite:** All STEP classes uncommented (`Entity` → `Fighter` → `MeleeFighter` / `RangedFighter` → `Arena` → `Game`) and the game runs.

---

## What you will practice

| OOP idea | How it shows up in this activity |
|---|---|
| **Inheritance** | `Warrior extends MeleeFighter` (or `extends Fighter`) |
| **Encapsulation** | Each class owns its own speed, damage, range, and sprite |
| **Polymorphism** | `Game` calls `attack()` — every character has its own version |
| **Composition** | `main.js` plugs any two characters into `new Game(p1, p2, arena)` |

```
Entity
  └── Fighter          (shared health, move, cooldown)
        ├── MeleeFighter
        │     ├── Warrior
        │     ├── Knight
        │     └── Dragon      ← you create these
        └── RangedFighter
              ├── Witch
              └── Assassin    ← or invent your own branch
```

You do **not** rewrite `Game` or `Arena`. You only add character classes and choose who fights.

---

## Assets already in this project

Ready-to-use idle sprites live in `images/characters/`:

| File | Good for |
|---|---|
| `images/characters/warrior.png` | Warrior |
| `images/characters/knight.png` | Knight |
| `images/characters/martial-hero.png` | Martial hero / monk |
| `images/characters/king.png` | King / royal fighter |
| `images/characters/samurai.png` | Samurai |
| `images/characters/witch.png` | Witch / dark mage |
| `images/characters/assassin.png` | Assassin |

> Tip: no dragon art is included. For a **Dragon**, reuse any sprite (e.g. `king.png` or `warrior.png`) and make the **stats** feel like a dragon (high HP, high damage, slow).

---

## Recipe: add one character in 5 steps

Follow this recipe every time. Example below creates a **Warrior**.

### Step 1 — Create a new class file

Create: `js/warrior.js`

```js
/*
 * warrior.js — custom character
 * Extends MeleeFighter so we reuse melee attack() logic.
 */

class Warrior extends MeleeFighter {
  constructor(name, x, controls) {
    // MeleeFighter sets default color/speed; we override below
    super(name, x, controls);

    // Identity
    this.name = name;
    this.spritePath = 'images/characters/warrior.png';
    this.artFacing = -1;          // PNG art faces left (see “Facing & artFacing” below)
    this.attackStyle = 'melee';   // 'melee' or 'ranged' (for CSS animation)
    this.color = '#ef4444';

    // Balance (tune these!)
    this.speed = 5;          // slower than default melee (6)
    this.attackRange = 75;   // a bit longer reach
    this.attackDamage = 18;  // hits harder
  }
}

globalThis.Warrior = Warrior;
```

**Why `extends MeleeFighter`?**  
You inherit `attack()` for free. You only change the numbers and the sprite.

### Step 2 — Load the script in `index.html`

Add your file **after** `melee-fighter.js` / `ranged-fighter.js` and **before** `arena.js`:

```html
<script src="js/melee-fighter.js"></script>
<script src="js/ranged-fighter.js"></script>
<script src="js/warrior.js"></script>   <!-- NEW -->
<script src="js/arena.js"></script>
```

Order matters: a subclass must load **after** its parent class.

### Step 3 — Put the character in the match (`js/main.js`)

At the top of `main.js`, declare which classes fight. Then wire them in `createGame()`:

```js
const P1_CLASS = Warrior;
const P2_CLASS = RangedFighter; // swap to Witch once you build it

function createGame() {
  const margin = 80;
  const p1 = new P1_CLASS('Warrior', margin, P1_CONTROLS);
  const p2 = new P2_CLASS('Player 2', 0, P2_CONTROLS);
  p2.position.x = arenaEl.clientWidth - p2.width - margin;

  // Face each other at spawn (works no matter which class is P1 or P2)
  p1.facing = 1;
  p2.facing = -1;

  const arena = new Arena(arenaEl.clientWidth);
  return new Game(p1, p2, arena);
}
```

Save → hard refresh (`Ctrl+Shift+R`). Player 1 should look and fight like a Warrior.

### Step 4 — Update the HUD labels (optional but nice)

In `index.html`, change the panel labels so they match:

```html
<span class="player-label">P1 · Warrior</span>
...
<span class="player-label">P2 · Ranged</span>
```

### Step 5 — Repeat for more characters

Copy the recipe for Witch, Dragon, Samurai, etc. Each character = **one file** + **one `<script>` tag** + **pick it in `P1_CLASS` / `P2_CLASS`**.

---

## Facing & `artFacing` (read this once)

At spawn, P1 faces **right** and P2 faces **left** so they look at each other. Movement updates `facing` when a fighter walks.

Each PNG also has a **default direction baked into the art**. That is separate from gameplay facing:

| Property | Who sets it | Meaning |
|---|---|---|
| `facing` | `Game` / movement | Which way the fighter should look in the arena (`1` = right, `-1` = left) |
| `artFacing` | Your character class | Which way the PNG art faces **before** any flip (`1` = right, `-1` = left) |

The UI flips the sprite when `facing !== artFacing`. That means **any character works as P1 or P2** — just change `P1_CLASS` / `P2_CLASS`.

### Which `artFacing` for each PNG?

| PNG | `artFacing` | Notes |
|---|---|---|
| `warrior.png` | `-1` | Art faces left |
| `witch.png` | `-1` | Art faces left |
| `samurai.png`, `king.png`, `martial-hero.png` | `1` | Art faces right — default, nothing extra |
| `knight.png`, `assassin.png` | `1` | Usually fine with default |

Example in your constructor:

```js
this.artFacing = -1; // only when your PNG faces left
```

If a fighter looks away from their opponent after spawn, check this table first.

---

## Character ideas (suggested stats)

Use these as a starting balance. Change them — that is part of the activity.

| Class | Extends | Sprite | `artFacing` | Speed | Range | Damage | Flavor |
|---|---|---|---|---|---|---|---|
| **Warrior** | `MeleeFighter` | `warrior.png` | `-1` | 5 | 75 | 18 | Slow, strong |
| **Knight** | `MeleeFighter` | `knight.png` | `1` | 4 | 70 | 16 | Tanky feel (see Challenge B) |
| **Witch** | `RangedFighter` | `witch.png` | `-1` | 4 | 160 | 12 | Long range, soft |
| **Samurai** | `MeleeFighter` | `samurai.png` | `1` | 7 | 65 | 14 | Fast glass cannon |
| **Assassin** | `MeleeFighter` | `assassin.png` | `1` | 8 | 55 | 20 | Short range, high damage |
| **Dragon** | `MeleeFighter` | any | `1` or `-1` | 3 | 90 | 22 | Match the PNG you pick |
| **King** | `MeleeFighter` | `king.png` | `1` | 5 | 80 | 15 | Balanced |

### Example: Witch (ranged subclass)

Create `js/witch.js`:

```js
class Witch extends RangedFighter {
  constructor(name, x, controls) {
    super(name, x, controls);
    this.name = name;
    this.spritePath = 'images/characters/witch.png';
    this.artFacing = -1;
    this.attackStyle = 'ranged';
    this.color = '#a855f7';
    this.speed = 4;
    this.attackRange = 160;
    this.attackDamage = 12;
  }
}

globalThis.Witch = Witch;
```

### Example: Dragon (custom `attack` override)

Create `js/dragon.js` — this one **overrides** `attack()` for a special rule (extra damage when close):

```js
class Dragon extends MeleeFighter {
  constructor(name, x, controls) {
    super(name, x, controls);
    this.name = name;
    this.spritePath = 'images/characters/warrior.png'; // reuse art; stats make it a dragon
    this.artFacing = -1;
    this.attackStyle = 'melee';
    this.color = '#dc2626';
    this.speed = 3;
    this.attackRange = 90;
    this.attackDamage = 22;
  }

  // Polymorphism: same method name, different behavior
  attack(target, now) {
    if (!this.canAttack(now)) return false;
    if (!this.isAlive() || !target.isAlive()) return false;

    this.beginAttackAttempt(now);

    if (this.distanceTo(target) > this.attackRange) return false;

    // Breath weapon: +5 bonus when very close
    const bonus = this.distanceTo(target) < 50 ? 5 : 0;
    target.takeDamage(this.attackDamage + bonus);
    return true;
  }
}

globalThis.Dragon = Dragon;
```

---

## Checklist (submit this)

Complete **at least 3** original character classes.

- [ ] Created 3+ files under `js/` (e.g. `warrior.js`, `witch.js`, `dragon.js`)
- [ ] Each class `extends` `MeleeFighter` or `RangedFighter` (or `Fighter` if you write your own `attack`)
- [ ] Each sets `spritePath`, `speed`, `attackRange`, `attackDamage`
- [ ] Left-facing PNGs (`warrior.png`, `witch.png`) set `artFacing = -1`
- [ ] Each is registered with `globalThis.YourClass = YourClass`
- [ ] Scripts are included in `index.html` in the correct order
- [ ] `P1_CLASS` / `P2_CLASS` (or `createGame()`) uses two of your characters
- [ ] `createGame()` sets `p1.facing = 1` and `p2.facing = -1`
- [ ] Match is playable after refresh

**Demo pair suggestion:** `Warrior` vs `Witch`

```js
const P1_CLASS = Warrior;
const P2_CLASS = Witch;
```

---

## Challenges (optional extras)

### A — Character select (easy)

At the top of `main.js`, pick classes with variables — then use the same `createGame()` from Step 3:

```js
const P1_CLASS = Warrior;
const P2_CLASS = Witch;
```

Swap `P1_CLASS` and `P2_CLASS` to try Witch as P1, Warrior as P2, etc. Facing still works because of `artFacing`.

### B — Extra health (medium)

`Fighter` keeps health private (`#health`). You cannot set HP from a subclass directly.

Options:
1. Add a public method on `Fighter` such as `setMaxHealth(amount)` (ask your teacher before editing shared base classes), **or**
2. Role-play “tankiness” with lower speed + lower damage taken by overriding `takeDamage` in your subclass:

```js
takeDamage(amount) {
  // Knight armor: take 30% less damage
  super.takeDamage(Math.floor(amount * 0.7));
}
```

### C — Fully custom fighter (hard)

`extends Fighter` (not Melee/Ranged) and write your own `attack(target, now)` from scratch. You must still call `this.beginAttackAttempt(now)` and respect `canAttack(now)`.

---

## Common mistakes

| Problem | Fix |
|---|---|
| Blank / missing character | Wrong `spritePath` spelling or file not under `images/characters/` |
| `Warrior is not defined` | Forgot `<script src="js/warrior.js">` or put it **before** `melee-fighter.js` |
| Character looks like old fighter | Hard-refresh (`Ctrl+Shift+R`). Confirm `spritePath` is set in the class |
| Fighter faces away from opponent | Set `artFacing` — see table in **Facing & artFacing** (`-1` for `warrior.png` / `witch.png`) |
| P2 stuck at the edge / off-screen | Use `p2.position.x = arenaEl.clientWidth - p2.width - margin` in `createGame()` |
| Attack does nothing | Range too short, or you overrode `attack()` and forgot `target.takeDamage(...)` |
| Both players same color glow | Normal for now — color is mostly for identity; focus on stats/sprites |

---

## How the UI finds your sprite

`js/ui.js` reads `fighter.spritePath` each frame and updates the `<img>` inside each fighter div. It also flips the sprite when `facing !== artFacing`.

That means: **the class owns the look**. Set `spritePath` (and `artFacing` when needed) in your character file — you should not need to edit image paths in `index.html` once your class is wired up.

`attackStyle` should be `'melee'` or `'ranged'` so the correct attack animation CSS class is applied.

---

## Reflection questions (write short answers)

1. Why is `Warrior extends MeleeFighter` better than copying all of `melee-fighter.js`?
2. What stays the same when you swap `new MeleeFighter(...)` for `new Dragon(...)` inside `Game`?
3. If two classes both implement `attack()`, which OOP principle is that?

---

## Teacher note

Sprites were extracted from the idle frames in `Personal/Projects/new-real-projects/nextjs_game/public/sprites/` (fantasy warrior, knight, martial hero, medieval king, samurai, yakuza enemy, bringer-of-death). Students only need the files under `images/characters/` in this starter.
