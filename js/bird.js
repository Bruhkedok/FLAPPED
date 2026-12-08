/* ==========================================================================
   BIRD MODULE
   Handles bird position, gravity, flapping, hitbox, and drawing.
   ========================================================================== */

class Bird {
  constructor() {
    this.width = CONFIG.BIRD_WIDTH;
    this.height = CONFIG.BIRD_HEIGHT;
    this.reset();
  }

  reset() {
    this.x = CONFIG.BIRD_X;
    this.y = CONFIG.BIRD_START_Y;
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

  draw(ctx) {
    ctx.fillStyle = "red";
    ctx.fillRect(this.x, this.y, 34, 24);

    ctx.drawImage(
        birdSprite,
        this.x - 10,
        this.y - 10,
        60,
        60
    );
}
}