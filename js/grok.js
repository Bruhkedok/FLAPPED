class grok {
  constructor() {
    this.width = CONFIG.BIRD_WIDTH;
    this.height = CONFIG.BIRD_HEIGHT;
    this.reset();
  }

  reset() {
    this.x = CONFIG.BIRD_X - 50;
    this.y = CONFIG.BIRD_START_Y + 50;
    this.velocityY = 0;
  }

  flap() {
    this.velocityY = CONFIG.FLAP_STRENGTH;
  }

  update(dt) {
    this.velocityY += CONFIG.GRAVITY * dt;
    if (this.velocityY > CONFIG.MAX_FALL_SPEED) {
      this.velocityY = CONFIG.MAX_FALL_SPEED;
    }

    this.y += this.velocityY * dt;

    // Keep the bird from flying above the top of the screen
    if (this.y < 0) {
      this.y = 0;
      this.velocityY = 0;
    }
  }

  getBounds() {
    return {
      left: this.x,
      right: this.x + this.width,
      top: this.y,
      bottom: this.y + this.height,
    };
  }


  getBounds() {
    return {
      left: this.x,
      right: this.x + this.width,
      top: this.y,
      bottom: this.y + this.height,
    };
  }

  draw(ctx) {
    if (!grokSprite.complete || grokSprite.naturalWidth === 0) {
        return
  }

ctx.drawImage(
    grokSprite,
    this.x,
    this.y,
    this.width,
    this.height
);
}
}