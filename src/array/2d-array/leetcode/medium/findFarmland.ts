// 1992. Find All Groups of Farmland

/**
You are given a 0-indexed m x n binary matrix land where a 0 represents a hectare of forested land and a 1 represents a hectare of farmland.

To keep the land organized, there are designated rectangular areas of hectares that consist entirely of farmland. These rectangular areas are called groups. No two groups are adjacent, meaning farmland in one group is not four-directionally adjacent to another farmland in a different group.

land can be represented by a coordinate system where the top left corner of land is (0, 0) and the bottom right corner of land is (m-1, n-1). Find the coordinates of the top left and bottom right corner of each group of farmland. A group of farmland with a top left corner at (r1, c1) and a bottom right corner at (r2, c2) is represented by the 4-length array [r1, c1, r2, c2].

Return a 2D array containing the 4-length arrays described above for each group of farmland in land. If there are no groups of farmland, return an empty array. You may return the answer in any order.


*/

/**
Example 1:


Input: land = [[1,0,0],[0,1,1],[0,1,1]]
Output: [[0,0,0,0],[1,1,2,2]]
Explanation:
The first group has a top left corner at land[0][0] and a bottom right corner at land[0][0].
The second group has a top left corner at land[1][1] and a bottom right corner at land[2][2].
Example 2:


Input: land = [[1,1],[1,1]]
Output: [[0,0,1,1]]
Explanation:
The first group has a top left corner at land[0][0] and a bottom right corner at land[1][1].
Example 3:


Input: land = [[0]]
Output: []
Explanation:
There are no groups of farmland.

*/

/**
Constraints:

m == land.length
n == land[i].length
1 <= m, n <= 300
land consists of only 0's and 1's.
Groups of farmland are rectangular in shape.
*/
// Brute force solution: TLE
// function findFarmland(land: number[][]): number[][] {
//   const m = land.length;
//   const n = land[0].length;
//   const result: number[][] = [];

//   for (let r = 0; r < m; r++) {
//     for (let c = 0; c < n; c++) {
//       // Skip forested land since it cannot be part of any farmland group.
//       if (land[r][c] === 0) continue;

//       // Check whether this cell is already inside any previously discovered rectangle.
//       let alreadyCovered = false;
//       for (const [r1, c1, r2, c2] of result) {
//         if (r >= r1 && r <= r2 && c >= c1 && c <= c2) {
//           alreadyCovered = true;
//           break;
//         }
//       }

//       if (alreadyCovered) continue;

//       // Expand downward from the top-left corner to find the bottom boundary.
//       let r2 = r;
//       while (r2 + 1 < m && land[r2 + 1][c] === 1) {
//         r2++;
//       }

//       // Expand rightward from the top-left corner to find the right boundary.
//       let c2 = c;
//       while (c2 + 1 < n && land[r][c2 + 1] === 1) {
//         c2++;
//       }

//       // Store the coordinates of the newly discovered farmland group.
//       result.push([r, c, r2, c2]);
//     }
//   }

//   return result;
// }

// Optimized solution: O(m*n)
function findFarmland(land: number[][]): number[][] {
  const m = land.length;
  const n = land[0].length;
  const result: number[][] = [];

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      // Skip forested land (0).
      if (land[r][c] === 0) continue;

      // A cell is the top-left corner only if it has no farmland directly above or to its left.
      const hasTopFarmland = r > 0 && land[r - 1][c] === 1;
      const hasLeftFarmland = c > 0 && land[r][c - 1] === 1;

      if (hasTopFarmland || hasLeftFarmland) continue;

      // Walk down along the left edge to find the bottom-most row (r2).
      let r2 = r;
      while (r2 + 1 < m && land[r2 + 1][c] === 1) {
        r2++;
      }

      // Walk right along the top edge to find the right-most column (c2).
      let c2 = c;
      while (c2 + 1 < n && land[r][c2 + 1] === 1) {
        c2++;
      }

      // Record the [r1, c1, r2, c2] coordinates of this farmland group.
      result.push([r, c, r2, c2]);
    }
  }

  return result;
}

// Example usage:
const land1 = [
  [1, 0, 0],
  [0, 1, 1],
  [0, 1, 1],
];
console.log(findFarmland(land1)); // Output: [[0, 0, 0, 0], [1, 1, 2, 2]]

const land2 = [
  [1, 1],
  [1, 1],
];
console.log(findFarmland(land2)); // Output: [[0, 0, 1, 1]]

const land3 = [[0]];
console.log(findFarmland(land3)); // Output: []
