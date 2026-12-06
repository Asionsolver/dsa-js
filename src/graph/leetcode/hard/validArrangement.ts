// 2097. Valid Arrangement of Pairs

/**
You are given a 0-indexed 2D integer array pairs where pairs[i] = [starti, endi]. An arrangement of pairs is valid if for every index i where 1 <= i < pairs.length, we have endi-1 == starti.

Return any valid arrangement of pairs.

Note: The inputs will be generated such that there exists a valid arrangement of pairs.


*/

/** 
Example 1:

Input: pairs = [[5,1],[4,5],[11,9],[9,4]]
Output: [[11,9],[9,4],[4,5],[5,1]]
Explanation:
This is a valid arrangement since endi-1 always equals starti.
end0 = 9 == 9 = start1 
end1 = 4 == 4 = start2
end2 = 5 == 5 = start3
Example 2:

Input: pairs = [[1,3],[3,2],[2,1]]
Output: [[1,3],[3,2],[2,1]]
Explanation:
This is a valid arrangement since endi-1 always equals starti.
end0 = 3 == 3 = start1
end1 = 2 == 2 = start2
The arrangements [[2,1],[1,3],[3,2]] and [[3,2],[2,1],[1,3]] are also valid.
Example 3:

Input: pairs = [[1,2],[1,3],[2,1]]
Output: [[1,2],[2,1],[1,3]]
Explanation:
This is a valid arrangement since endi-1 always equals starti.
end0 = 2 == 2 = start1
end1 = 1 == 1 = start2

*/

/**
Constraints:

1 <= pairs.length <= 105
pairs[i].length == 2
0 <= starti, endi <= 109
starti != endi
No two pairs are exactly the same.
There exists a valid arrangement of pairs.

*/

// Brute force backtracking solution to find a valid arrangement of pairs: TLE
// function validArrangement(pairs: number[][]): number[][] {
//   const n = pairs.length;
//   // Map each start value to the list of pair indices starting with that value.
//   const startToIndices = new Map<number, number[]>();
//   for (let i = 0; i < n; i++) {
//     const start = pairs[i][0];
//     if (!startToIndices.has(start)) {
//       startToIndices.set(start, []);
//     }
//     startToIndices.get(start)!.push(i);
//   }

//   const visited = new Array<boolean>(n).fill(false);
//   const currentPath: number[][] = [];

//   function backtrack(lastEnd: number): boolean {
//     // Base case: all pairs have been arranged validly.
//     if (currentPath.length === n) {
//       return true;
//     }

//     const candidates = startToIndices.get(lastEnd) || [];
//     for (const idx of candidates) {
//       if (visited[idx]) continue;

//       // Choose the current pair and mark it as visited.
//       visited[idx] = true;
//       currentPath.push(pairs[idx]);

//       // Recursively try to complete the remaining arrangement.
//       if (backtrack(pairs[idx][1])) {
//         return true;
//       }

//       // Backtrack: undo the choice if it leads to a dead end.
//       currentPath.pop();
//       visited[idx] = false;
//     }

//     return false;
//   }

//   // Try starting the arrangement with each pair.
//   for (let i = 0; i < n; i++) {
//     visited[i] = true;
//     currentPath.push(pairs[i]);

//     if (backtrack(pairs[i][1])) {
//       return currentPath;
//     }

//     currentPath.pop();
//     visited[i] = false;
//   }

//   return [];
// }

// Optimized solution using Hierholzer's Algorithm to find an Eulerian path in a directed graph.
function validArrangement(pairs: number[][]): number[][] {
  // Adjacency list to represent the directed graph, plus in-degree and out-degree maps.
  const adj = new Map<number, number[]>();
  const inDegree = new Map<number, number>();
  const outDegree = new Map<number, number>();

  for (const [u, v] of pairs) {
    if (!adj.has(u)) {
      adj.set(u, []);
    }
    adj.get(u)!.push(v);

    outDegree.set(u, (outDegree.get(u) ?? 0) + 1);
    inDegree.set(v, (inDegree.get(v) ?? 0) + 1);
  }

  // Find the starting node: a node with (outDegree - inDegree === 1).
  // If none exists (Eulerian Circuit), any node with outgoing edges works.
  let startNode = pairs[0][0];
  for (const [node, outCount] of outDegree.entries()) {
    const inCount = inDegree.get(node) ?? 0;
    if (outCount - inCount === 1) {
      startNode = node;
      break;
    }
  }

  // Use an explicit stack for iterative Hierholzer's Algorithm to avoid call stack overflow.
  const stack: number[] = [startNode];
  const postOrderPath: number[] = [];

  while (stack.length > 0) {
    const curr = stack[stack.length - 1];
    const neighbors = adj.get(curr);

    // If current node still has unused outgoing edges, traverse one of them.
    if (neighbors && neighbors.length > 0) {
      const nextNode = neighbors.pop()!;
      stack.push(nextNode);
    } else {
      // No outgoing edges left; record this node in post-order.
      postOrderPath.push(stack.pop()!);
    }
  }

  // Reconstruct the pairs by reading postOrderPath in reverse.
  const result: number[][] = [];
  for (let i = postOrderPath.length - 1; i > 0; i--) {
    result.push([postOrderPath[i], postOrderPath[i - 1]]);
  }

  return result;
}
// Example usage:
const pairs1 = [
  [5, 1],
  [4, 5],
  [11, 9],
  [9, 4],
];
console.log(validArrangement(pairs1)); // Output: [[11,9],[9,4],[4,5],[5,1]]

const pairs2 = [
  [1, 3],
  [3, 2],
  [2, 1],
];
console.log(validArrangement(pairs2)); // Output: [[1,3],[3,2],[2,1]]

const pairs3 = [
  [1, 2],
  [1, 3],
  [2, 1],
];
console.log(validArrangement(pairs3)); // Output: [[1,2],[2,1],[1,3]]
