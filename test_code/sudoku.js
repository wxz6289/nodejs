// 从字符串创建数独棋盘
function createBoardFromString(str) {
  return str
    .trim()
    .split("\n")
    .map((line) => line.trim().split(/\s+/).map(Number));
}

// 示例数独棋盘
const sudokuString = `0 9 2 4 8 1 7 6 3
4 1 3 7 6 2 9 8 5
8 6 7 3 5 9 4 1 2
6 2 4 1 9 5 3 7 8
7 5 9 8 4 3 1 2 6
1 3 8 6 2 7 5 9 4
2 7 1 5 3 8 6 4 9
3 8 6 9 1 4 2 5 7
0 4 5 2 7 6 8 3 1`;

const board = createBoardFromString(sudokuString);
console.log("原始数独棋盘:");
console.log(board.map((row) => row.join(" ")).join("\n"));
console.log("\n");

// 解决数独并输出结果
const solved = solveSudoku(board);
if (solved) {
  console.log("解决后的数独棋盘:");
  const result = board
    .reduce((pre, cur) => {
      pre.push(`${cur.join(" ")}`);
      return pre;
    }, [])
    .join("\n");
  console.log(result);
} else {
  console.log("无法解决这个数独棋盘");
}

function solveSudoku(board) {
  function isValid(row, col, num) {
    // 检查行
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num) return false;
    }

    // 检查列
    for (let i = 0; i < 9; i++) {
      if (board[i][col] === num) return false;
    }

    // 检查3x3方格
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[startRow + i][startCol + j] === num) return false;
      }
    }

    return true; // 如果所有检查都通过，返回true
  }

  function backtrack() {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(row, col, num)) {
              board[row][col] = num;
              if (backtrack()) return true;
              board[row][col] = 0; // 回溯
            }
          }
          return false; // 如果1-9都不能放置，返回false
        }
      }
    }
    return true; // 所有位置都填满了，返回true
  }

  return backtrack();
}
