/*
 * ranged-fighter.js — STEP 3B
 *
 * Requires STEP 1 + STEP 2 first.
 * Uncomment this class to enable ranged behavior.
 */


class RangedFighter extends Fighter {
  constructor(name, x, controls) {
    super(name, x, '#38bdf8', controls, { speed: 5 });
    this.spritePath = 'images/ranged-fighter.png';
    this.attackStyle = 'ranged';
    this.attackRange = 130;
    this.attackDamage = 10;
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

globalThis.RangedFighter = RangedFighter;

