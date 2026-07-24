# Fighter Arena — Student Starter (Guided OOP Mode)

This version is prepared for class discussion where you **uncomment classes one by one**.

## How to run

1. Open this folder in VS Code
2. Double-click `index.html`
3. You will first see an overlay telling which classes are still commented out

## Enable order (important)

Uncomment the full class block in this order:

1. `js/entity.js`  → `Entity`
2. `js/fighter.js` → `Fighter`
3. `js/melee-fighter.js` → `MeleeFighter`
4. `js/ranged-fighter.js` → `RangedFighter`
5. `js/arena.js` → `Arena`
6. `js/game.js` → `Game`

After each step: save file and refresh browser.

Once all are uncommented, the game becomes playable:
- P1: A / D move, F attack
- P2: Left / Right move, L attack
- R restart

## Why this format

- Students see one class at a time
- Easier to explain properties and methods in sequence
- Prevents rushing into full code without understanding

## Next activity

After the game runs, open **[ACTIVITY-add-characters.md](./ACTIVITY-add-characters.md)** — students create OOP character classes (Warrior, Witch, Dragon, etc.) using the sprites in `images/characters/`.

## Files

```
student-starter/
├── index.html
├── ACTIVITY-add-characters.md
├── console-demo.js
├── css/style.css
├── images/
│   ├── melee-fighter.png
│   ├── ranged-fighter.png
│   └── characters/          ← warrior, witch, knight, …
└── js/
    ├── entity.js
    ├── fighter.js
    ├── melee-fighter.js
    ├── ranged-fighter.js
    ├── arena.js
    ├── game.js
    ├── ui.js
    └── main.js
```
