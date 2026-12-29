let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".rst-btn");
let msgContainer = document.querySelector(".msg-container");
let newGameBtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");
let container = document.querySelector(".container");

let playerX = document.querySelector("#player-x");
let playerO = document.querySelector("#player-o");

let xturn = document.querySelector("#xturn");
let oturn = document.querySelector("#oturn");

// true = Human's turn (X)
// false = BOT's turn (O)
let turn0 = true;

let gameOver = false;
let botTimer;
let resultTimer;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

// Update the active player's glow
const updateGlow = () => {
  playerX.classList.remove("active");
  playerO.classList.remove("active");

  if (turn0) {
    playerX.classList.add("active");
    xturn.innerText = "your turn";
    oturn.innerText = "";
  } else {
    playerO.classList.add("active");
    xturn.innerText = "";
    oturn.innerText = "thinking...";
  }
};

updateGlow();

// Display winner
const showWinner = (winner) => {
  msgContainer.classList.remove("hide");
  container.classList.add("blur");

  msg.innerText = `Congratulations 🎉 🎉 🎉 ${winner} is the Winner!`;
};

// Disable all boxes
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

// Enable all boxes
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

// Display draw
const showDraw = () => {
  msgContainer.classList.remove("hide");
  container.classList.add("blur");

  msg.innerText = "Game Draw! 🤝";
};

// Check winner or draw
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let posval1 = boxes[pattern[0]].innerText;
    let posval2 = boxes[pattern[1]].innerText;
    let posval3 = boxes[pattern[2]].innerText;

    if (posval1 !== "" && posval1 === posval2 && posval2 === posval3) {
      gameOver = true;
      disableBoxes();

      xturn.innerText = "";
      oturn.innerText = "";

      resultTimer = setTimeout(() => {
        showWinner(posval1);
      }, 400);

      return true;
    }
  }

  let isDraw = [...boxes].every((box) => box.innerText !== "");

  if (isDraw) {
    gameOver = true;
    disableBoxes();

    xturn.innerText = "";
    oturn.innerText = "";

    showDraw();

    return true;
  }

  return false;
};

// BOT places O in the selected box
const botMove = (index) => {
  boxes[index].innerText = "O";
  boxes[index].disabled = true;

  if (checkWinner()) {
    return;
  }

  turn0 = true;
  updateGlow();
};

// BOT checks whether it can win
const botWinningMove = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 === "O" && pos2 === "O" && pos3 === "") {
      botMove(pattern[2]);
      return true;
    } else if (pos1 === "O" && pos2 === "" && pos3 === "O") {
      botMove(pattern[1]);
      return true;
    } else if (pos1 === "" && pos2 === "O" && pos3 === "O") {
      botMove(pattern[0]);
      return true;
    }
  }

  return false;
};

// BOT blocks human's winning move
const botBlockingMove = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 === "X" && pos2 === "X" && pos3 === "") {
      botMove(pattern[2]);
      return true;
    } else if (pos1 === "X" && pos2 === "" && pos3 === "X") {
      botMove(pattern[1]);
      return true;
    } else if (pos1 === "" && pos2 === "X" && pos3 === "X") {
      botMove(pattern[0]);
      return true;
    }
  }

  return false;
};

// BOT chooses a random empty box
const botRandomMove = () => {
  let emptyBoxes = [];

  boxes.forEach((box, index) => {
    if (box.innerText === "") {
      emptyBoxes.push(index);
    }
  });

  if (emptyBoxes.length === 0) {
    return;
  }

  let randomIndex = Math.floor(Math.random() * emptyBoxes.length);

  botMove(emptyBoxes[randomIndex]);
};

// BOT decision-making function
const botTurn = () => {
  if (gameOver) {
    return;
  }

  // First priority: BOT tries to win
  if (botWinningMove()) {
    return;
  }

  // Second priority: BOT blocks X
  if (botBlockingMove()) {
    return;
  }

  // Third priority: Random empty box
  botRandomMove();
};

// Human plays X
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (!turn0 || gameOver) {
      return;
    }

    if (box.disabled || box.innerText !== "") {
      return;
    }

    box.innerText = "X";
    box.disabled = true;

    turn0 = false;

    if (checkWinner()) {
      return;
    }

    updateGlow();

    // BOT plays after 500 milliseconds
    botTimer = setTimeout(() => {
      botTurn();
    }, 500);
  });
});

// Reset game
const resetGame = () => {
  clearTimeout(botTimer);
  clearTimeout(resultTimer);

  gameOver = false;
  turn0 = true;

  enableBoxes();

  msgContainer.classList.add("hide");
  container.classList.remove("blur");

  updateGlow();
};

// New Game button
newGameBtn.addEventListener("click", resetGame);

// Reset button
resetbtn.addEventListener("click", resetGame);
