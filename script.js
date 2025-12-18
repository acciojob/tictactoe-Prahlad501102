const container = document.querySelector(".container");

container.innerHTML = `
  <h1>Tic Tac Toe</h1>

  <div class="inputs">
    Player 1 <input id="player-1" placeholder="enter name"><br>
    Player 2 <input id="player-2" placeholder="enter name"><br><br>
    <button id="submit">Start Game</button>
  </div>

  <div class="message"></div>

  <div class="board" style="display:none"></div>
`;

let currentPlayer = "X";
let p1 = "", p2 = "", currentName = "";
let gameOver = false;

const board = document.querySelector(".board");
const message = document.querySelector(".message");

// create board ONCE
const cells = [];
for (let i = 1; i <= 9; i++) {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.id = i;
  board.appendChild(cell);
  cells.push(cell);
}

document.getElementById("submit").onclick = () => {
  p1 = document.getElementById("player-1").value;
  p2 = document.getElementById("player-2").value;

  if (!p1 || !p2) return;

  board.style.display = "grid";
  message.innerText = `${p1}, you're up`;
  currentName = p1;
};

cells.forEach(cell => {
  cell.onclick = () => {
    if (cell.innerText || gameOver) return;

    cell.innerText = currentPlayer;

    if (checkWin()) {
      message.innerText = `${currentName} congratulations you won!`;
      gameOver = true;
      return;
    }

    switchTurn();
  };
});

function switchTurn() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
    currentName = p2;
  } else {
    currentPlayer = "X";
    currentName = p1;
  }
  message.innerText = `${currentName}, you're up`;
}

function checkWin() {
  const win = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return win.some(p => {
    if (p.every(i => cells[i].innerText === currentPlayer)) {
      p.forEach(i => cells[i].classList.add("winner"));
      return true;
    }
  });
}
