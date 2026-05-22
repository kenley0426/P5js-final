// RESET BUTTON
let resetBtn;

function setup() {
  createCanvas(300, 600);

  cols = 10;
  rows = 20;
  size = 30;

  // Create reset button
  resetBtn = createButton("Reset Game");
  resetBtn.position(10, 610);
  resetBtn.mousePressed(resetGame);

  startGame();
}

function startGame() {

  gameOver = false;

  board = [];

  for (let y = 0; y < rows; y++) {
    board[y] = [];

    for (let x = 0; x < cols; x++) {
      board[y][x] = 0;
    }
  }

  shapes = [
    [[1,1],[1,1]],

    [[1,1,1,1]],

    [[1,1,1],
     [0,1,0]],

    [[1,1,0],
     [0,1,1]]
  ];

  newPiece();
}

function resetGame() {
  startGame();
}

function draw() {
  background(20);

  drawBoard();

  if (!gameOver) {

    drawPiece();

    if (frameCount % 30 == 0) {
      moveDown();
    }

  } else {

    fill(255, 0, 0);
    textSize(40);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width / 2, height / 2);
  }
}

function newPiece() {
  piece = {
    shape: random(shapes),
    x: 4,
    y: 0,
    c: color(random(255), random(255), random(255))
  };

  // GAME OVER CHECK
  if (hit()) {
    gameOver = true;
  }
}

function drawBoard() {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {

      stroke(50);

      if (board[y][x]) {
        fill(board[y][x]);
      } else {
        fill(40);
      }

      rect(x * size, y * size, size, size);
    }
  }
}

function drawPiece() {
  fill(piece.c);

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {

      if (piece.shape[y][x]) {

        rect(
          (piece.x + x) * size,
          (piece.y + y) * size,
          size,
          size
        );
      }
    }
  }
}

function moveDown() {
  piece.y++;

  if (hit()) {
    piece.y--;

    merge();

    clearLines();

    newPiece();
  }
}

function hit() {

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {

      if (piece.shape[y][x]) {

        let nx = piece.x + x;
        let ny = piece.y + y;

        if (nx < 0 || nx >= cols || ny >= rows) {
          return true;
        }

        if (ny >= 0 && board[ny][nx]) {
          return true;
        }
      }
    }
  }

  return false;
}

function merge() {

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {

      if (piece.shape[y][x]) {

        board[piece.y + y][piece.x + x] = piece.c;
      }
    }
  }
}

function clearLines() {

  for (let y = rows - 1; y >= 0; y--) {

    let full = true;

    for (let x = 0; x < cols; x++) {

      if (!board[y][x]) {
        full = false;
      }
    }

    if (full) {

      board.splice(y, 1);

      board.unshift(new Array(cols).fill(0));

      y++;
    }
  }
}

function rotatePiece() {

  let old = piece.shape;

  let rotated = [];

  for (let x = 0; x < old[0].length; x++) {

    rotated[x] = [];

    for (let y = old.length - 1; y >= 0; y--) {
      rotated[x].push(old[y][x]);
    }
  }

  piece.shape = rotated;

  if (hit()) {
    piece.shape = old;
  }
}

function keyPressed() {

  if (gameOver) return;

  // Left
  if (keyCode === LEFT_ARROW) {
    piece.x--;

    if (hit()) {
      piece.x++;
    }
  }

  // Right
  if (keyCode === RIGHT_ARROW) {
    piece.x++;

    if (hit()) {
      piece.x--;
    }
  }

  // Down
  if (keyCode === DOWN_ARROW) {
    moveDown();
  }

  // Up Arrow = rotate
  if (keyCode === UP_ARROW) {
    rotatePiece();
  }

  // Space = instant drop
  if (key === ' ') {

    while (!hit()) {
      piece.y++;
    }

    piece.y--;

    merge();

    clearLines();

    newPiece();
  }
}