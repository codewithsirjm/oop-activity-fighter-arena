import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { join, dirname } from 'path';

const root = dirname(fileURLToPath(import.meta.url));
const g = globalThis;

const classFiles = [
  'entity.js',
  'fighter.js',
  'melee-fighter.js',
  'ranged-fighter.js',
  'arena.js',
  'game.js',
];

for (const file of classFiles) {
  new Function('globalThis', readFileSync(join(root, 'js', file), 'utf8'))(g);
}

const p1Controls = { left: 'KeyA', right: 'KeyD', attack: 'KeyF' };
const p2Controls = { left: 'ArrowLeft', right: 'ArrowRight', attack: 'KeyL' };

const p1 = new g.MeleeFighter('Player 1', 100, p1Controls);
const p2 = new g.RangedFighter('Player 2', 500, p2Controls);
const game = new g.Game(p1, p2, new g.Arena(800));

console.log('=== Fighter Arena — Console Demo ===');
console.log('Before:', p1.getHealth(), p2.getHealth());

p1.position.x = 450;
p2.position.x = 500;
game.handleAttack(p1, p2, performance.now());
console.log('After P1 (Melee) attacks P2:', p1.getHealth(), p2.getHealth());

game.handleAttack(p2, p1, performance.now());
console.log('After P2 (Ranged) attacks P1:', p1.getHealth(), p2.getHealth());

while (p1.isAlive() && p2.isAlive()) {
  p1.position.x = 450;
  p2.position.x = 500;
  game.handleAttack(p1, p2, performance.now() + Math.random() * 1000);
  if (!p2.isAlive()) break;
  p1.position.x = 450;
  p2.position.x = 500;
  game.handleAttack(p2, p1, performance.now() + Math.random() * 1000);
}

const winner = game.getWinner();
console.log('Winner:', winner ? winner.name : 'Draw');
