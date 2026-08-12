const P1_CONTROLS = { left: 'KeyA', right: 'KeyD', attack: 'KeyF' };
const P2_CONTROLS = { left: 'ArrowLeft', right: 'ArrowRight', attack: 'KeyL' };

const keys = Object.create(null);
const arenaEl = document.getElementById('arena');

const ui = initUI({
  p1Health: document.getElementById('p1-health'),
  p2Health: document.getElementById('p2-health'),
  p1HpText: document.getElementById('p1-hp-text'),
  p2HpText: document.getElementById('p2-hp-text'),
  statusText: document.getElementById('status-text'),
  overlay: document.getElementById('overlay'),
  overlayText: document.getElementById('overlay-text'),
  fighterP1: document.getElementById('fighter-p1'),
  fighterP2: document.getElementById('fighter-p2'),
});

const REQUIRED_CLASSES = [
  'Entity',
  'Fighter',
  'MeleeFighter',
  'RangedFighter',
  'Arena',
  'Game',
];

function missingClassSteps() {
  return REQUIRED_CLASSES.filter((name) => typeof globalThis[name] !== 'function');
}

const missing = missingClassSteps();

if (missing.length > 0) {
  const status = document.getElementById('status-text');
  const overlay = document.getElementById('overlay');
  const overlayText = document.getElementById('overlay-text');
  status.textContent = 'Class-by-class mode';
  overlayText.textContent = 'Uncomment OOP STEP files first: ' + missing.join(', ');
  overlay.classList.remove('hidden');
} else {
  let game = createGame();

  document.addEventListener('keydown', (e) => {
    keys[e.code] = true;

    if (e.code === 'KeyR') restart();

    const now = performance.now();
    const p1 = game.getPlayer1();
    const p2 = game.getPlayer2();

    if (e.code === p1.controls.attack) game.handleAttack(p1, p2, now);
    if (e.code === p2.controls.attack) game.handleAttack(p2, p1, now);
  });

  document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  document.getElementById('restart-btn').addEventListener('click', restart);

  function createGame() {
    const margin = 80;
    const p1 = new MeleeFighter('Player 1', margin, P1_CONTROLS);
    const p2 = new RangedFighter('Player 2', 0, P2_CONTROLS);
    p2.position.x = arenaEl.clientWidth - p2.width - margin;
    p1.facing = 1;
    p2.facing = -1;
    const arena = new Arena(arenaEl.clientWidth);
    return new Game(p1, p2, arena);
  }

  function restart() {
    game = createGame();
  }

  function loop() {
    game.updateMovement(keys, arenaEl.clientWidth, arenaEl.clientHeight);
    ui.update(game);
    requestAnimationFrame(loop);
  }

  loop();
}
