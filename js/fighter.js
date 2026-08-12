/*
 * fighter.js — STEP 2
 *
 * Requires STEP 1 (Entity) uncommented first.
 * Uncomment this whole class block.
 */


class Fighter extends Entity {
  #health = 100;
  #attackCooldownUntil = 0;

  constructor(name, x, color, controls, options = {}) {
    super(x, 0);
    this.name = name;
    this.color = color;
    this.controls = controls;
    this.speed = options.speed ?? 6;
    this.facing = 1;
    this.artFacing = options.artFacing ?? 1;
    this.attackAnimUntil = 0;
    this.hitFlashUntil = 0;
  }

  getHealth() {
    return this.#health;
  }

  isAlive() {
    return this.#health > 0;
  }

  takeDamage(amount) {
    this.#health = Math.max(0, this.#health - amount);
    this.playHit(performance.now());
  }

  playAttack(now) {
    this.attackAnimUntil = now + 200;
  }

  playHit(now) {
    this.hitFlashUntil = now + 250;
  }

  beginAttackAttempt(now) {
    this.playAttack(now);
    this.startAttackCooldown(now);
  }

  move(direction) {
    if (direction === 0) return;
    this.position.x += direction * this.speed;
    this.facing = direction > 0 ? 1 : -1;
  }

  canAttack(now) {
    return now >= this.#attackCooldownUntil && this.isAlive();
  }

  startAttackCooldown(now, ms = 450) {
    this.#attackCooldownUntil = now + ms;
  }

  distanceTo(other) {
    return Math.abs(this.getCenterX() - other.getCenterX());
  }

  attack(target, now) {
    throw new Error(`${this.constructor.name} must implement attack()`);
  }
}

globalThis.Fighter = Fighter;

