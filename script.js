const cells = document.querySelectorAll(".cell");

let currentPlayer = "N";
let gameOver = false;

cells.forEach(function (cell) {
  cell.addEventListener("click", function () {

    if (gameOver) return;

    if (cell.textContent !== "") return;

    cell.textContent = currentPlayer;

    checkWinner();

    if (!gameOver) {
      currentPlayer = currentPlayer === "N" ? "S" : "N";
    }

  });
});

function checkWinner() {

  const values = [];

  cells.forEach(function (cell) {
    values.push(cell.textContent);
  });

  const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
  ];

  for (let i = 0; i < winPatterns.length; i++) {

    const a = winPatterns[i][0];
    const b = winPatterns[i][1];
    const c = winPatterns[i][2];

    if (
      values[a] !== "" &&
      values[a] === values[b] &&
      values[b] === values[c]
    ) {

      alert(values[a] + " Menang!");

      gameOver = true;

      return;
    }
  }

  let penuh = true;

  for (let i = 0; i < values.length; i++) {
    if (values[i] === "") {
      penuh = false;
      break;
    }
  }

  if (penuh) {
    alert("Permainan Seri!");
    gameOver = true;
  }

}

function restartGame() {

  cells.forEach(function (cell) {
    cell.textContent = "";
  });

  currentPlayer = "N";
  gameOver = false;

}