/*
 * melee-fighter.js — STEP 3A
 *
 * Requires STEP 1 + STEP 2 first.
 * Uncomment this class to enable melee behavior.
 */


class MeleeFighter extends Fighter {
  constructor(name, x, controls) {
    super(name, x, '#f97316', controls, { speed: 6 });
    this.spritePath = 'images/melee-fighter.png';
    this.artFacing = -1;
    this.attackStyle = 'melee';
    this.attackRange = 70;
    this.attackDamage = 15;
  }

  attack(target, now) {
    if (!this.canAttack(now)) return false;
    if (!this.isAlive()) return false;

    this.beginAttackAttempt(now);

    if (!target.isAlive()) return false;
    if (this.distanceTo(target) > this.attackRange) return false;

    target.takeDamage(this.attackDamage);
    return true;
  }
}

globalThis.MeleeFighter = MeleeFighter;

