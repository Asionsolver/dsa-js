// 3530. Maximum Profit from Valid Topological Order in DAG

/**
You are given a Directed Acyclic Graph (DAG) with n nodes labeled from 0 to n - 1, represented by a 2D array edges, where edges[i] = [ui, vi] indicates a directed edge from node ui to vi. Each node has an associated score given in an array score, where score[i] represents the score of node i.

You must process the nodes in a valid topological order. Each node is assigned a 1-based position in the processing order.

The profit is calculated by summing up the product of each node's score and its position in the ordering.

Return the maximum possible profit achievable with an optimal topological order.

A topological order of a DAG is a linear ordering of its nodes such that for every directed edge u → v, node u comes before v in the ordering.
*/

/**

Example 1:

Input: n = 2, edges = [[0,1]], score = [2,3]

Output: 8

Explanation:



Node 1 depends on node 0, so a valid order is [0, 1].

Node	Processing Order	Score	Multiplier	Profit Calculation
0	1st	2	1	2 × 1 = 2
1	2nd	3	2	3 × 2 = 6
The maximum total profit achievable over all valid topological orders is 2 + 6 = 8.

Example 2:

Input: n = 3, edges = [[0,1],[0,2]], score = [1,6,3]

Output: 25

Explanation:



Nodes 1 and 2 depend on node 0, so the most optimal valid order is [0, 2, 1].

Node	Processing Order	Score	Multiplier	Profit Calculation
0	1st	1	1	1 × 1 = 1
2	2nd	3	2	3 × 2 = 6
1	3rd	6	3	6 × 3 = 18
The maximum total profit achievable over all valid topological orders is 1 + 6 + 18 = 25.
*/

/**
 Constraints:

1 <= n == score.length <= 22
1 <= score[i] <= 105
0 <= edges.length <= n * (n - 1) / 2
edges[i] == [ui, vi] denotes a directed edge from ui to vi.
0 <= ui, vi < n
ui != vi
The input graph is guaranteed to be a DAG.
There are no duplicate edges.
 */

// Brute-force backtracking solution to find the maximum profit from valid topological orders in a DAG.(TLE)
// function maxProfit(n: number, edges: number[][], score: number[]): number {
//   const adj: number[][] = Array.from({ length: n }, () => []);
//   const inDegree: number[] = new Array(n).fill(0);

//   // Build adjacency list and compute in-degree for each node.
//   for (const [u, v] of edges) {
//     adj[u].push(v);
//     inDegree[v]++;
//   }

//   const visited: boolean[] = new Array(n).fill(false);
//   let maxTotalProfit = 0;

//   // Try every valid node at the current 1-based position.
//   function backtrack(position: number, currentProfit: number): void {
//     // Base case: all nodes have been placed in a valid order.
//     if (position > n) {
//       maxTotalProfit = Math.max(maxTotalProfit, currentProfit);
//       return;
//     }

//     for (let node = 0; node < n; node++) {
//       // Skip nodes that are already used or still have unmet prerequisites.
//       if (visited[node] || inDegree[node] !== 0) continue;

//       // Choose the current node and unlock its dependent neighbors.
//       visited[node] = true;
//       for (const next of adj[node]) {
//         inDegree[next]--;
//       }

//       backtrack(position + 1, currentProfit + score[node] * position);

//       // Undo the choice to explore other valid topological orders.
//       for (const next of adj[node]) {
//         inDegree[next]++;
//       }
//       visited[node] = false;
//     }
//   }

//   backtrack(1, 0);
//   return maxTotalProfit;
// }

// Optimized DP solution using bitmasking to find the maximum profit from valid topological orders in a DAG.
function maxProfit(n: number, edges: number[][], score: number[]): number {
  const prereqMask = new Int32Array(n);

  // Encode all required prerequisite nodes for each node as a bitmask.
  for (const [u, v] of edges) {
    prereqMask[v] |= 1 << u;
  }

  const totalStates = 1 << n;
  const fullMask = totalStates - 1;

  // Precompute the number of set bits (processed nodes) for every mask in O(1) lookup.
  const popcount = new Uint8Array(totalStates);
  for (let mask = 1; mask < totalStates; mask++) {
    popcount[mask] = popcount[mask >> 1] + (mask & 1);
  }

  // dp[mask] stores the max profit after processing the exact set of nodes in mask.
  const dp = new Int32Array(totalStates);
  dp.fill(-1);
  dp[0] = 0;

  for (let mask = 0; mask < fullMask; mask++) {
    const baseProfit = dp[mask];

    // Skip masks that cannot be reached through any valid topological prefix.
    if (baseProfit === -1) continue;

    // The next placed node gets the 1-based position (count of processed nodes + 1).
    const pos = popcount[mask] + 1;

    // Iterate only through nodes that have not been processed yet.
    let remaining = fullMask ^ mask;
    while (remaining !== 0) {
      const lowestBit = remaining & -remaining;
      const nextNode = 31 - Math.clz32(lowestBit);
      remaining ^= lowestBit;

      // Ensure all prerequisites of nextNode are already included in mask.
      if ((mask & prereqMask[nextNode]) !== prereqMask[nextNode]) continue;

      const nextMask = mask | lowestBit;
      const candidate = baseProfit + score[nextNode] * pos;

      // Update the best profit achievable for nextMask.
      if (candidate > dp[nextMask]) {
        dp[nextMask] = candidate;
      }
    }
  }

  return dp[fullMask];
}

// Example usage:
const n1 = 2;
const edges1 = [[0, 1]];
const score1 = [2, 3];
console.log(maxProfit(n1, edges1, score1)); // Output: 8

const n2 = 3;
const edges2 = [
  [0, 1],
  [0, 2],
];
const score2 = [1, 6, 3];
console.log(maxProfit(n2, edges2, score2)); // Output: 25
