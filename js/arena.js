/*
 * arena.js — STEP 4
 *
 * Arena handles floor and x-boundary clamping.
 * Uncomment after fighter classes.
 */

/*
class Arena {
  constructor(width, floorOffset = 0.4) {
    this.width = width;
    this.floorOffset = floorOffset;
  }

  getFloorY(containerHeight) {
    return containerHeight * (1 - this.floorOffset);
  }

  clampFighter(fighter, containerHeight) {
    const floorY = this.getFloorY(containerHeight);
    fighter.position.y = floorY - fighter.height;
    fighter.position.x = Math.max(0, Math.min(this.width - fighter.width, fighter.position.x));
  }
}

globalThis.Arena = Arena;
*/
