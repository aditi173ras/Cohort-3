//selection
const board = document.querySelector(".board");
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const restart = document.querySelector(".restart-game");
const start = document.querySelector(".start-game");
const highScore = document.querySelector("#high-score");
const score = document.querySelector("#score");

// all variables for blocks on board
const blockWidth = 30;
const blockHeight = 30;
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
const blocksArr = [];

// all variables for game logic
let snake = [
  {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  },
];
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
let direction = null;
let intervalId = null;
let timeout = null;
let scoreCount = 0;
let highScoreCount = 0

// blocks making in the board
const makeBlocks = (rows, cols) => {
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let block = document.createElement("div");
      block.classList.add("block");
      board.append(block);
      // array of all the position of blocks
      blocksArr[`${i}-${j}`] = block;
    }
  }
};
makeBlocks(rows, cols);

// Show the initial snake and food before the game starts
blocksArr[`${snake[0].x}-${snake[0].y}`].classList.add("head");
blocksArr[`${food.x}-${food.y}`].classList.add("food");

// main working logic
const logic = () => {
  let head = null;

  blocksArr[`${food.x}-${food.y}`].classList.add("food");

  // setting up direction
  if (direction === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (direction === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  } else if (direction === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (direction === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  }

  // Game Over
  if (head === null) return;

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);
    modal.style.display = "flex";
    start.style.display = "none";
    restart.style.display = "flex";
    intervalId = null;
    return;
  }

  snake.forEach((box) => {
    blocksArr[`${box.x}-${box.y}`].classList.remove("fill", "head");
  });

  // setting of food location when snake ate it
  if (`${food.x}-${food.y}` === `${head.x}-${head.y}`) {
    blocksArr[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    // setting score count
    scoreCount += 10;
    score.innerText = scoreCount;

    snake.unshift(head);
  } else {
    snake.unshift(head);
    snake.pop();
  }
};

// start game
const startGame = () => {
  logic();

  snake.forEach((box, index) => {
    const block = blocksArr[`${box.x}-${box.y}`];

    if (index === 0) {
      block.classList.add("head");
    } else {
      block.classList.add("fill");
    }
  });
};

// listner for click btn
addEventListener("click", (e) => {
  let data = e.target.className;

  if (data === "btn-start") {
    highScoreCount = Number(localStorage.getItem('High-Score')) || 0
    highScore.innerText = highScoreCount;
    modal.style.display = "none";
    timeout = setTimeout(() => {
      overlay.style.display = "flex";
    }, 50);
  }

  if (data === "btn-restart") {
    modal.style.display = "none";
    timeout = setTimeout(() => {
      overlay.style.display = "flex";
    }, 50);

    // removing existing food and snake & direction
    blocksArr[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((box, index) => {
      const block = blocksArr[`${box.x}-${box.y}`];

      if (index === 0) {
        block.classList.remove("head");
      } else {
        block.classList.remove("fill");
      }
    });
    snake = null;
    food = null;
    direction = null;
    if (scoreCount > highScoreCount) {
      highScoreCount = scoreCount;
      localStorage.setItem('High-Score', highScoreCount)
    }

    scoreCount = 0;
    score.innerText = scoreCount;
    highScore.innerText = highScoreCount;

    // adding new snake
    snake = [
      {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
      },
    ];
    blocksArr[`${snake[0].x}-${snake[0].y}`].classList.add("head");
    // adding new food
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocksArr[`${food.x}-${food.y}`].classList.add("food");
  }
});

// listner for keys
addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && intervalId === null) {
    e.preventDefault();

    clearTimeout(timeout);
    overlay.style.display = "none";

    intervalId = setInterval(() => {
      startGame();
    }, 150);
  }

  if (e.key === "ArrowDown") {
    direction = "down";
  } else if (e.key === "ArrowUp") {
    direction = "up";
  } else if (e.key === "ArrowLeft") {
    direction = "left";
  } else if (e.key === "ArrowRight") {
    direction = "right";
  }
});
