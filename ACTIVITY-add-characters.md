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
              └── Samurai     ← or invent your own branch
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

Find `createGame()` and swap constructors:

```js
function createGame() {
  const p1 = new Warrior('Warrior', 80, P1_CONTROLS);
  const p2 = new RangedFighter('Player 2', arenaEl.clientWidth - 140, P2_CONTROLS);
  const arena = new Arena(arenaEl.clientWidth);
  return new Game(p1, p2, arena);
}
```

Save → refresh browser. Player 1 should now look and fight like a Warrior.

### Step 4 — Update the HUD labels (optional but nice)

In `index.html`, change the panel labels so they match:

```html
<span class="player-label">P1 · Warrior</span>
...
<span class="player-label">P2 · Ranged</span>
```

### Step 5 — Repeat for more characters

Copy the recipe for Witch, Dragon, Samurai, etc. Each character = **one file** + **one `<script>` tag** + **choose it in `createGame()`**.

---

## Character ideas (suggested stats)

Use these as a starting balance. Change them — that is part of the activity.

| Class | Extends | Sprite | Speed | Range | Damage | Flavor |
|---|---|---|---|---|---|---|
| **Warrior** | `MeleeFighter` | `warrior.png` | 5 | 75 | 18 | Slow, strong |
| **Knight** | `MeleeFighter` | `knight.png` | 4 | 70 | 16 | Tanky feel (see Challenge B) |
| **Witch** | `RangedFighter` | `witch.png` | 4 | 160 | 12 | Long range, soft |
| **Samurai** | `MeleeFighter` | `samurai.png` | 7 | 65 | 14 | Fast glass cannon |
| **Assassin** | `MeleeFighter` | `assassin.png` | 8 | 55 | 20 | Short range, high damage |
| **Dragon** | `MeleeFighter` | any | 3 | 90 | 22 | Slow boss energy |
| **King** | `MeleeFighter` | `king.png` | 5 | 80 | 15 | Balanced |

### Example: Witch (ranged subclass)

Create `js/witch.js`:

```js
class Witch extends RangedFighter {
  constructor(name, x, controls) {
    super(name, x, controls);
    this.name = name;
    this.spritePath = 'images/characters/witch.png';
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
- [ ] Each is registered with `globalThis.YourClass = YourClass`
- [ ] Scripts are included in `index.html` in the correct order
- [ ] `createGame()` uses two of your characters
- [ ] Match is playable after refresh

**Demo pair suggestion:** `Warrior` vs `Witch`

```js
const p1 = new Warrior('Warrior', 80, P1_CONTROLS);
const p2 = new Witch('Witch', arenaEl.clientWidth - 140, P2_CONTROLS);
```

---

## Challenges (optional extras)

### A — Character select (easy)

At the top of `main.js`, pick classes with variables:

```js
const P1_CLASS = Warrior;
const P2_CLASS = Witch;

function createGame() {
  const p1 = new P1_CLASS('P1', 80, P1_CONTROLS);
  const p2 = new P2_CLASS('P2', arenaEl.clientWidth - 140, P2_CONTROLS);
  return new Game(p1, p2, new Arena(arenaEl.clientWidth));
}
```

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
| Attack does nothing | Range too short, or you overrode `attack()` and forgot `target.takeDamage(...)` |
| Both players same color glow | Normal for now — color is mostly for identity; focus on stats/sprites |

---

## How the UI finds your sprite

`js/ui.js` reads `fighter.spritePath` every frame and updates the `<img>`.  
That means: **the class owns the look**. You should not need to edit image paths in `index.html` once `spritePath` is set.

`attackStyle` should be `'melee'` or `'ranged'` so the correct attack animation CSS class is applied.

---

## Reflection questions (write short answers)

1. Why is `Warrior extends MeleeFighter` better than copying all of `melee-fighter.js`?
2. What stays the same when you swap `new MeleeFighter(...)` for `new Dragon(...)` inside `Game`?
3. If two classes both implement `attack()`, which OOP principle is that?

---

## Teacher note

Sprites were extracted from the idle frames in `Personal/Projects/new-real-projects/nextjs_game/public/sprites/` (fantasy warrior, knight, martial hero, medieval king, samurai, yakuza enemy, bringer-of-death). Students only need the files under `images/characters/` in this starter.
