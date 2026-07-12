class Entity {
  constructor(x, y, width = 72, height = 96) {
    this.position = { x, y };
    this.width = width;
    this.height = height;
  }

  getCenterX() {
    return this.position.x + this.width / 2;
  }
}

globalThis.Entity = Entity;
