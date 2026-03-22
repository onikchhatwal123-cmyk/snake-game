const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const gridSize = 20;

let snake = [{x:10,y:10}];
let direction = "RIGHT";
let food = {x:10,y:10};
let speed = 300;
let score = 0;

// sounds
let eatSound = new Audio("freesound_community-snake-hissing-6092");
let gameOverSound = new Audio("ok.mp3");

const startBtn = document.getElementById("startBtn");

function draw() {
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // grid lines
  ctx.strokeStyle = "#333";
  for (let i = 0; i < canvas.width / gridSize; i++) {
    for (let j = 0; j < canvas.height / gridSize; j++) {
      ctx.strokeRect(i * gridSize, j * gridSize, gridSize, gridSize);
    }
  }

  // snake
  ctx.fillStyle = '#00FF00';
  snake.forEach(segment => {
    ctx.fillRect(
      segment.x * gridSize,
      segment.y * gridSize,
      gridSize - 2,
      gridSize - 2
    );
  });

  // food
  ctx.fillStyle = '#FF0000';
  ctx.fillRect(
    food.x * gridSize,
    food.y * gridSize,
    gridSize - 2,
    gridSize - 2
  );

  // score display
  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.fillText("Score: " + score, 10, 20);
}

function move() {
  let head = {
    x: snake[0].x,
    y: snake[0].y
  };

  if (direction === 'UP') head.y--;
  if (direction === 'DOWN') head.y++;
  if (direction === 'LEFT') head.x--;
  if (direction === 'RIGHT') head.x++;

  snake.unshift(head);

  if (head.x === food.x &&
      head.y === food.y) {
    score++;

    // eat sound
    eatSound.currentTime = 0;
    eatSound.play();

    // speed increase
    if (score % 5 === 0 && speed > 50) {
      speed -= 20;
    }

    placeFood();
  } else {
    snake.pop(); 
  }
}

document.addEventListener('keydown',
  changeDirection);

function changeDirection(event) {
  const key = event.key;

  if (key === 'ArrowUp' &&
      direction !== 'DOWN')
    direction = 'UP';

  if (key === 'ArrowDown' &&
      direction !== 'UP')
    direction = 'DOWN';

  if (key === 'ArrowLeft' &&
      direction !== 'RIGHT')
    direction = 'LEFT';

  if (key === 'ArrowRight' &&
      direction !== 'LEFT')
    direction = 'RIGHT';
}

function checkCollision() {
  const head = snake[0];
  const tileCount = canvas.width / gridSize;

  if (head.x < 0 ||
      head.x >= tileCount ||
      head.y < 0 ||
      head.y >= tileCount)
    return true;

  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x &&
        head.y === snake[i].y)
      return true;
  }

  return false;
}

function placeFood() {
  const tileCount = canvas.width / gridSize;

  food.x = Math.floor(
    Math.random() * tileCount);
  food.y = Math.floor(
    Math.random() * tileCount);
}

function gameLoop() {
  move();

  if (checkCollision()) {

    // game over sound
    gameOverSound.currentTime = 0;
    gameOverSound.play();

    alert('Game Over! Score: ' + score);

    snake = [{x: 10, y: 10}];
    direction = 'RIGHT';
    score = 0;
    speed = 300;
    placeFood();
  }

  draw();

  setTimeout(gameLoop, speed);
}

function startGame() {
  snake = [{x:10,y:10}];
  direction = "RIGHT";
  score = 0;
  speed = 300;
  placeFood();
  gameLoop();
}

startBtn.addEventListener("click", startGame);

draw();
placeFood();