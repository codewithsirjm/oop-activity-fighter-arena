/*
 * game.js — STEP 5
 *
 * Game composes fighters + arena and controls flow.
 * Uncomment when STEP 1-4 are enabled.
 */

/*
class Game {
  #player1;
  #player2;
  #winner = null;
  #arena;

  constructor(player1, player2, arena) {
    this.#player1 = player1;
    this.#player2 = player2;
    this.#arena = arena;
  }

  getFighters() {
    return [this.#player1, this.#player2];
  }

  getPlayer1() {
    return this.#player1;
  }

  getPlayer2() {
    return this.#player2;
  }

  getWinner() {
    return this.#winner;
  }

  isOver() {
    return this.#winner !== null;
  }

  handleAttack(attacker, defender, now) {
    if (this.isOver()) return false;
    const landed = attacker.attack(defender, now);
    this.#checkWinner();
    return landed;
  }

  updateMovement(keys, arenaWidth, arenaHeight) {
    if (this.isOver()) return;

    const [p1, p2] = this.getFighters();

    if (keys[p1.controls.left]) p1.move(-1);
    if (keys[p1.controls.right]) p1.move(1);
    if (keys[p2.controls.left]) p2.move(-1);
    if (keys[p2.controls.right]) p2.move(1);

    this.#arena.width = arenaWidth;
    this.#arena.clampFighter(p1, arenaHeight);
    this.#arena.clampFighter(p2, arenaHeight);

    this.#checkWinner();
  }

  reset(player1, player2) {
    this.#player1 = player1;
    this.#player2 = player2;
    this.#winner = null;
  }

  #checkWinner() {
    const [p1, p2] = this.getFighters();
    if (!p1.isAlive() && p2.isAlive()) this.#winner = p2;
    else if (!p2.isAlive() && p1.isAlive()) this.#winner = p1;
    else if (!p1.isAlive() && !p2.isAlive()) this.#winner = null;
  }
}

globalThis.Game = Game;
*/
