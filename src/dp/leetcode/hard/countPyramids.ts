// 2088. Count Fertile Pyramids in a Land

/**
A farmer has a rectangular grid of land with m rows and n columns that can be divided into unit cells. Each cell is either fertile (represented by a 1) or barren (represented by a 0). All cells outside the grid are considered barren.

A pyramidal plot of land can be defined as a set of cells with the following criteria:

The number of cells in the set has to be greater than 1 and all cells must be fertile.
The apex of a pyramid is the topmost cell of the pyramid. The height of a pyramid is the number of rows it covers. Let (r, c) be the apex of the pyramid, and its height be h. Then, the plot comprises of cells (i, j) where r <= i <= r + h - 1 and c - (i - r) <= j <= c + (i - r).
An inverse pyramidal plot of land can be defined as a set of cells with similar criteria:

The number of cells in the set has to be greater than 1 and all cells must be fertile.
The apex of an inverse pyramid is the bottommost cell of the inverse pyramid. The height of an inverse pyramid is the number of rows it covers. Let (r, c) be the apex of the pyramid, and its height be h. Then, the plot comprises of cells (i, j) where r - h + 1 <= i <= r and c - (r - i) <= j <= c + (r - i).
Some examples of valid and invalid pyramidal (and inverse pyramidal) plots are shown below. Black cells indicate fertile cells.


Given a 0-indexed m x n binary matrix grid representing the farmland, return the total number of pyramidal and inverse pyramidal plots that can be found in grid.
*/

/**
Example 1:


Input: grid = [[0,1,1,0],[1,1,1,1]]
Output: 2
Explanation: The 2 possible pyramidal plots are shown in blue and red respectively.
There are no inverse pyramidal plots in this grid. 
Hence total number of pyramidal and inverse pyramidal plots is 2 + 0 = 2.
Example 2:


Input: grid = [[1,1,1],[1,1,1]]
Output: 2
Explanation: The pyramidal plot is shown in blue, and the inverse pyramidal plot is shown in red. 
Hence the total number of plots is 1 + 1 = 2.
Example 3:


Input: grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
Output: 13
Explanation: There are 7 pyramidal plots, 3 of which are shown in the 2nd and 3rd figures.
There are 6 inverse pyramidal plots, 2 of which are shown in the last figure.
The total number of plots is 7 + 6 = 13.
*/

/**
Constraints:

m == grid.length
n == grid[i].length
1 <= m, n <= 1000
1 <= m * n <= 105
grid[i][j] is either 0 or 1.
*/

// Brute Force Approach
// function countPyramids(grid: number[][]): number {
//   const m = grid.length;
//   const n = grid[0].length;
//   let total = 0;

//   for (let r = 0; r < m; r++) {
//     for (let c = 0; c < n; c++) {
//       // Only a fertile cell (1) can be the apex of a pyramid.
//       if (grid[r][c] === 0) continue;

//       // 1. Expand downwards to count normal pyramids with apex at (r, c).
//       for (let h = 2; ; h++) {
//         const targetRow = r + h - 1;
//         const leftCol = c - (h - 1);
//         const rightCol = c + (h - 1);

//         // Stop if the pyramid base goes out of grid bounds.
//         if (targetRow >= m || leftCol < 0 || rightCol >= n) break;

//         let isRowFertile = true;
//         for (let col = leftCol; col <= rightCol; col++) {
//           if (grid[targetRow][col] === 0) {
//             isRowFertile = false;
//             break;
//           }
//         }

//         // If any cell in this row is barren, no taller pyramid is possible here.
//         if (!isRowFertile) break;
//         total++;
//       }

//       // 2. Expand upwards to count inverse pyramids with apex at (r, c).
//       for (let h = 2; ; h++) {
//         const targetRow = r - (h - 1);
//         const leftCol = c - (h - 1);
//         const rightCol = c + (h - 1);

//         if (targetRow < 0 || leftCol < 0 || rightCol >= n) break;

//         let isRowFertile = true;
//         for (let col = leftCol; col <= rightCol; col++) {
//           if (grid[targetRow][col] === 0) {
//             isRowFertile = false;
//             break;
//           }
//         }

//         if (!isRowFertile) break;
//         total++;
//       }
//     }
//   }

//   return total;
// }

// Optimized Approach using Dynamic Programming
function countPyramids(grid: number[][]): number {
  // Helper function to count normal pyramids pointing upwards (expanding downwards).
  const countDownwardPyramids = (mat: number[][]): number => {
    const m = mat.length;
    const n = mat[0].length;

    // dp[r][c] stores the maximum height of a pyramid with apex at (r, c).
    const dp: number[][] = Array.from({ length: m }, () =>
      new Array(n).fill(0),
    );
    let total = 0;

    // Traverse from bottom row to top row so subproblems below are already solved.
    for (let r = m - 1; r >= 0; r--) {
      for (let c = 0; c < n; c++) {
        // Barren cells cannot form any pyramid.
        if (mat[r][c] === 0) continue;

        // Cells on the bottom or left/right edges can only form a pyramid of height 1.
        if (r === m - 1 || c === 0 || c === n - 1) {
          dp[r][c] = 1;
        } else {
          // A pyramid of height h requires three overlapping pyramids of height h - 1 below.
          dp[r][c] =
            1 + Math.min(dp[r + 1][c - 1], dp[r + 1][c], dp[r + 1][c + 1]);
        }

        // Only pyramids with height >= 2 are valid; max height H yields (H - 1) pyramids.
        if (dp[r][c] > 1) {
          total += dp[r][c] - 1;
        }
      }
    }

    return total;
  };

  // Count normal pyramids on the original grid.
  const normalCount = countDownwardPyramids(grid);

  // Reverse row order (without mutating grid) so inverse pyramids become normal pyramids.
  const inverseCount = countDownwardPyramids([...grid].reverse());

  return normalCount + inverseCount;
}

// Example usage:
const grid1 = [
  [0, 1, 1, 0],
  [1, 1, 1, 1],
];
console.log(countPyramids(grid1)); // Output: 2

const grid2 = [
  [1, 1, 1],
  [1, 1, 1],
];
console.log(countPyramids(grid2)); // Output: 2

const grid3 = [
  [1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [0, 1, 0, 0, 1],
];
console.log(countPyramids(grid3)); // Output: 13
