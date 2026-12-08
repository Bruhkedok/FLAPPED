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


  getBounds() {
    return {
      left: this.x,
      right: this.x + this.width,
      top: this.y,
      bottom: this.y + this.height,
    };
  }

  draw(ctx) {
    ctx.save();

    // Move rotation origin to bird center
    ctx.translate(
      this.x + this.width / 2,
      this.y + this.height / 2
    );

    // Calculate tilt
    const angle = Math.max(
      -0.5,
      Math.min(0.8, this.velocityY / 600)
    );

    ctx.rotate(angle);

    // Draw bird sprite
    ctx.drawImage(
      birdSprite,
      -this.width / 2,
      -this.height / 2,
      this.width,
      this.height
    );

    ctx.restore();
  }
}