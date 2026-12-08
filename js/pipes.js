/* ==========================================================================
   PIPES MODULE
   Spawns, moves, scores, checks collisions, and draws pipe pairs.
   ========================================================================== */

class PipeManager {
  constructor() {
    this.reset();
  }

  reset() {
    this.pipes = [];
    this.distanceSinceLastPipe = 0;
  }

  spawnPipe() {
    const playableHeight = CONFIG.CANVAS_HEIGHT - CONFIG.GROUND_HEIGHT;
    const maxTopHeight =
      playableHeight - CONFIG.PIPE_GAP - CONFIG.PIPE_MIN_BOTTOM;

    const topHeight =
      CONFIG.PIPE_MIN_TOP +
      Math.random() * Math.max(0, maxTopHeight - CONFIG.PIPE_MIN_TOP);

    this.pipes.push({
      x: CONFIG.CANVAS_WIDTH,
      width: CONFIG.PIPE_WIDTH,
      topHeight: topHeight,
      bottomY: topHeight + CONFIG.PIPE_GAP,
      scored: false,
    });
  }

  update(dt, birdBounds, onScore) {
    const moveAmount = CONFIG.PIPE_SPEED * dt;

    // Track horizontal distance traveled so pipe spacing stays consistent at any speed
    this.distanceSinceLastPipe += moveAmount;
    if (this.distanceSinceLastPipe >= CONFIG.PIPE_SPACING) {
      this.spawnPipe();
      this.distanceSinceLastPipe = 0;
    }

    for (const pipe of this.pipes) {
      pipe.x -= moveAmount;

      // Award a point once the bird passes the center of the pipe
      if (!pipe.scored && pipe.x + pipe.width / 2 < birdBounds.left) {
        pipe.scored = true;
        onScore();
      }
    }

    // Remove pipes that have scrolled off the left side of the screen
    this.pipes = this.pipes.filter((pipe) => pipe.x + pipe.width > 0);
  }

  checkCollision(birdBounds) {
    for (const pipe of this.pipes) {
      const overlapsX =
        birdBounds.right > pipe.x && birdBounds.left < pipe.x + pipe.width;

      if (!overlapsX) {
        continue;
      }

      const hitsTopPipe = birdBounds.top < pipe.topHeight;
      const hitsBottomPipe = birdBounds.bottom > pipe.bottomY;

      if (hitsTopPipe || hitsBottomPipe) {
        return true;
      }
    }

    return false;
  }

  draw(ctx) {
    const playableHeight = CONFIG.CANVAS_HEIGHT - CONFIG.GROUND_HEIGHT;

    ctx.fillStyle = CONFIG.COLORS.PIPE;
    ctx.strokeStyle = CONFIG.COLORS.PIPE_BORDER;
    ctx.lineWidth = 2;

    for (const pipe of this.pipes) {
      // Top pipe
      ctx.fillRect(pipe.x, 0, pipe.width, pipe.topHeight);
      ctx.strokeRect(pipe.x, 0, pipe.width, pipe.topHeight);

      // Bottom pipe
      const bottomHeight = playableHeight - pipe.bottomY;
      ctx.fillRect(pipe.x, pipe.bottomY, pipe.width, bottomHeight);
      ctx.strokeRect(pipe.x, pipe.bottomY, pipe.width, bottomHeight);
    }
  }
}
