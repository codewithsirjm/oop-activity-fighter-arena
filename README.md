# Fighter Arena — Student Starter

Clone this repo for PF 101 midterm lab work.

## How to run

1. Open this folder in VS Code  
2. Double-click `index.html`  
3. Fight: P1 A/D + F · P2 ←/→ + L · R restart  

All STEP classes (`Entity` → `Game`) are already enabled — the default match is Melee vs Ranged.

## Midterm activity

Follow **[ACTIVITY-add-characters.md](./ACTIVITY-add-characters.md)** to add your own character classes (Warrior, Witch, Dragon, etc.) using the PNG sprites in `images/characters/`.

The guide covers:

- 5-step recipe (class file → script tag → `P1_CLASS` / `P2_CLASS` in `main.js`)
- **`artFacing`** — fix sprite direction when swapping P1/P2
- Submit checklist and optional challenges

## Guided uncomment mode (optional)

If your instructor wants you to build STEP classes from scratch, re-comment the class blocks in `js/entity.js` through `js/game.js` and uncomment one file at a time in this order:

1. `entity.js` → `Entity`  
2. `fighter.js` → `Fighter`  
3. `melee-fighter.js` → `MeleeFighter`  
4. `ranged-fighter.js` → `RangedFighter`  
5. `arena.js` → `Arena`  
6. `game.js` → `Game`  

Refresh after each step. `main.js` shows an overlay listing any classes still missing.

## Files

```
student-starter/
├── index.html
├── ACTIVITY-add-characters.md
├── css/style.css
├── images/
│   ├── melee-fighter.png
│   ├── ranged-fighter.png
│   └── characters/          ← warrior, witch, knight, …
└── js/
    ├── entity.js … game.js  ← base OOP classes
    ├── ui.js                ← reads spritePath + artFacing
    └── main.js              ← swap fighters here
```
