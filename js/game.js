/* ==========================================================================
   GAME MODULE
   Main loop, state management ('ready', 'playing', 'gameover'), input, & UI.
   ========================================================================== */
const birdSprite = new Image();

birdSprite.onload = () => console.log("Bird sprite loaded successfully.");
birdSprite.onerror = () => console.error("Failed to load bird sprite.");

birdSprite.src = "assets/eren.png";

const grokSprite = new Image();
grokSprite.src = "assets/grok.png";

   class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.canvas.width = CONFIG.CANVAS_WIDTH;
    this.canvas.height = CONFIG.CANVAS_HEIGHT;

    this.bird = new Bird();
    this.pipes = new PipeManager();
    this.grok = new grok();

    this.state = "ready"; // 'ready' | 'playing' | 'gameover'
    this.score = 0;
    this.bestScore = this.loadBestScore();
    this.lastTime = 0;

    this.bindInput();
  }

  loadBestScore() {
    try {
      return Number(localStorage.getItem("flappy_best_score")) || 0;
    } catch {
      return 0;
    }
  }

  saveBestScore() {
    try {
      localStorage.setItem("flappy_best_score", String(this.bestScore));
    } catch {
      // Ignore storage errors (e.g., restricted browser contexts)
    }
  }

  bindInput() {
    const triggerAction = () => this.handleAction();

    window.addEventListener("keydown", (event) => {
      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        if (!event.repeat) {
          triggerAction();
        }
      }
    });

    this.canvas.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      triggerAction();
    });
  }

  handleAction() {
    if (this.state === "ready") {
      this.state = "playing";
      this.bird.flap();
      return;
    }

    if (this.state === "playing") {
      this.bird.flap();
      return;
    }

  else if (this.state === "gameover" || this.state === "victory") {
    this.resetGame();
}
  }

  resetGame() {
    this.bird.reset();
    this.pipes.reset();
    this.score = 0;
    this.state = "ready";
  }

  endGame() {
    this.state = "gameover";
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      this.saveBestScore();
    }
  }

 update(dt) {
    if (this.state === "playing") {
        this.bird.update(dt);

        const birdBounds = this.bird.getBounds();

       this.pipes.update(dt, birdBounds, () => {
    this.score += 1;

    if (this.score >= 15) {
        this.state = "victory";

        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            this.saveBestScore();
        }
    }
});

        const groundY = CONFIG.CANVAS_HEIGHT - CONFIG.GROUND_HEIGHT;
        const hitGround = birdBounds.bottom >= groundY;
        const hitPipe = this.pipes.checkCollision(birdBounds);

        if (hitGround) {
            this.bird.y = groundY - this.bird.height;
            this.endGame();
        } else if (hitPipe) {
            this.endGame();
        }
    }

    // Grok follows Eren visually
    this.grok.update(dt);

    this.grok.x += (this.bird.x - 55 - this.grok.x) * 3 * dt;
    this.grok.y += (this.bird.y - this.grok.y) * 3 * dt;
}
  drawBackground() {
    this.ctx.fillStyle = CONFIG.COLORS.SKY;
    this.ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
  }

  drawGround() {
    const groundY = CONFIG.CANVAS_HEIGHT - CONFIG.GROUND_HEIGHT;

    this.ctx.fillStyle = CONFIG.COLORS.GROUND;
    this.ctx.fillRect(0, groundY, CONFIG.CANVAS_WIDTH, CONFIG.GROUND_HEIGHT);

    // Simple grass trim strip at the top of the ground
    this.ctx.fillStyle = CONFIG.COLORS.GROUND_TOP;
    this.ctx.fillRect(0, groundY, CONFIG.CANVAS_WIDTH, 10);
  }

  drawScore() {
    this.ctx.save();
    this.ctx.font = "bold 40px system-ui, sans-serif";
    this.ctx.textAlign = "center";
    this.ctx.fillStyle = CONFIG.COLORS.TEXT_SHADOW;
    this.ctx.fillText(String(this.score), CONFIG.CANVAS_WIDTH / 2 + 2, 62);
    this.ctx.fillStyle = CONFIG.COLORS.TEXT;
    this.ctx.fillText(String(this.score), CONFIG.CANVAS_WIDTH / 2, 60);
    this.ctx.restore();
  }

  drawMessage(title, lines) {
    const centerX = CONFIG.CANVAS_WIDTH / 2;
    const centerY = CONFIG.CANVAS_HEIGHT / 2 - 30;

    this.ctx.save();
    this.ctx.fillStyle = CONFIG.COLORS.OVERLAY_BG;
    this.ctx.fillRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    this.ctx.textAlign = "center";
    this.ctx.fillStyle = CONFIG.COLORS.TEXT;

    this.ctx.font = "bold 32px system-ui, sans-serif";
    this.ctx.fillText(title, centerX, centerY);

    this.ctx.font = "18px system-ui, sans-serif";
    lines.forEach((line, index) => {
      this.ctx.fillText(line, centerX, centerY + 38 + index * 28);
    });
    this.ctx.restore();
  }

  draw() {
    this.drawBackground();
    this.pipes.draw(this.ctx);
    this.drawGround();
    this.bird.draw(this.ctx);
    this.grok.draw(this.ctx);

    if (this.state === "playing") {
      this.drawScore();
    } else if (this.state === "ready") {
      this.drawMessage("Flappy Bird", ["Press Space / Up or Click to Flap"]);
    } else if (this.state === "gameover") {
      this.drawMessage("Game Over", [
        `Score: ${this.score}  |  Best: ${this.bestScore}`,
        "Press Space / Up or Click to Restart",
      ]);
    }
    else if (this.state === "victory") {
    this.drawMessage("YOU WIN!", [
        "Eren escaped Grok!",
        "You scored 15 points!",
        "Click to play again"
    ]);
}
  }

  start() {
    const loop = (timestamp) => {
      if (!this.lastTime) {
        this.lastTime = timestamp;
      }

      // Convert ms to seconds and clamp to avoid huge jumps after tab switching
      const dt = Math.min((timestamp - this.lastTime) / 1000, 0.05);
      this.lastTime = timestamp;

      this.update(dt);
      this.draw();

      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("game-canvas");
  const game = new Game(canvas);
  game.start();
});
