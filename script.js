const container = document.querySelector(".container");

// ---- Initial UI ----
container.innerHTML = `
  <h1>Tic Tac Toe</h1>

  <div>
    Player 1 <input id="player-1" placeholder="enter name"><br>
    Player 2 <input id="player-2" placeholder="enter name"><br><br>
    <button id="submit">Start Game</button>
  </div>
`;

let currentPlayer = "X";
let currentName = "";
let p1 = "", p2 = "";
let gameOver = false;

document.getElementById("submit").onclick = () => {
  p1 = document.getElementById("player-1").value;
  p2 = document.getElementById("player-2").value;

  if (!p1 || !p2) return;

  container.innerHTML = `
    <h1>Tic Tac Toe</h1>
    <div class="message">${p1}, you're up</div>
    <div class="board"></div>
  `;

  currentName = p1;
  createBoard();
};

function createBoard() {
  const board = document.querySelector(".board");
  const cells = [];

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.id = i + 1;
    board.appendChild(cell);
    cells.push(cell);

    cell.onclick = () => {
      if (cell.innerText || gameOver) return;

      cell.innerText = currentPlayer;

      if (checkWin(cells)) {
        document.querySelector(".message").innerText =
          `${currentName} congratulations you won!`;
        gameOver = true;
        return;
      }

      switchTurn();
    };
  }
}

function switchTurn() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
    currentName = p2;
  } else {
    currentPlayer = "X";
    currentName = p1;
  }

  document.querySelector(".message").innerText =
    `${currentName}, you're up`;
}

function checkWin(cells) {
  const win = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return win.some(pattern => {
    if (pattern.every(i => cells[i].innerText === currentPlayer)) {
      pattern.forEach(i => cells[i].classList.add("winner"));
      return true;
    }
  });
}
