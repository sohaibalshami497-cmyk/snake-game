document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const resetBtn = document.getElementById("resetBtn");

  const box = 20;
  const canvasSize = 400;
  let snake, direction, food, score, game;

  resetGame();

  function resetGame() {
    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;
    placeFood();
    scoreEl.textContent = "Score: 0";
    clearInterval(game);
    game = setInterval(moveSnake, 150);
  }

  resetBtn.addEventListener("click", resetGame);

  function placeFood() {
    food = {
      x: Math.floor(Math.random() * (canvasSize / box)) * box,
      y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
  }

  function drawBoard() {
    for (let row = 0; row < canvasSize / box; row++) {
      for (let col = 0; col < canvasSize / box; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? "#a8d05f" : "#b9e375";
        ctx.fillRect(col * box, row * box, box, box);
      }
    }
  }

  function drawSnake() {
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#4a90e2" : "#357ab7"; // Head vs Body
      ctx.beginPath();
      ctx.roundRect(segment.x, segment.y, box, box, 8);
      ctx.fill();

      // Draw eyes on the head
      if (index === 0) {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(segment.x + 6, segment.y + 6, 4, 0, Math.PI * 2);
        ctx.arc(segment.x + 14, segment.y + 6, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(segment.x + 6, segment.y + 6, 2, 0, Math.PI * 2);
        ctx.arc(segment.x + 14, segment.y + 6, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawFood() {
    ctx.beginPath();
    ctx.arc(food.x + box / 2, food.y + box / 2, box / 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();

    // Leaf
    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.ellipse(food.x + box / 2, food.y + box / 2 - 10, 5, 8, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw() {
    drawBoard();
    drawFood();
    drawSnake();
  }

  function moveSnake() {
    let head = { ...snake[0] };

    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;

    // Collision with walls or self
    if (
      head.x < 0 ||
      head.x >= canvasSize ||
      head.y < 0 ||
      head.y >= canvasSize ||
      snake.some((s, i) => i !== 0 && s.x === head.x && s.y === head.y)
    ) {
      clearInterval(game);
      alert("Game Over! Final Score: " + score);
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score++;
      scoreEl.textContent = "Score: " + score;
      placeFood();
    } else {
      snake.pop();
    }

    draw();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  });

  draw();
});

// Add roundRect support if browser doesn’t support it
CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  this.beginPath();
  this.moveTo(x + r, y);
  this.arcTo(x + w, y, x + w, y + h, r);
  this.arcTo(x + w, y + h, x, y + h, r);
  this.arcTo(x, y + h, x, y, r);
  this.arcTo(x, y, x + w, y, r);
  this.closePath();
  return this;
};
