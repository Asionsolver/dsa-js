// 1791. Find Center of Star Graph

/**
There is an undirected star graph consisting of n nodes labeled from 1 to n. A star graph is a graph where there is one center node and exactly n - 1 edges that connect the center node with every other node.

You are given a 2D integer array edges where each edges[i] = [ui, vi] indicates that there is an edge between the nodes ui and vi. Return the center of the given star graph.


*/

/**
Example 1:


Input: edges = [[1,2],[2,3],[4,2]]
Output: 2
Explanation: As shown in the figure above, node 2 is connected to every other node, so 2 is the center.
Example 2:

Input: edges = [[1,2],[5,1],[1,3],[1,4]]
Output: 1
*/

/**
Constraints:

3 <= n <= 105
edges.length == n - 1
edges[i].length == 2
1 <= ui, vi <= n
ui != vi
The given edges represent a valid star graph.
*/

// Brute Force Approach
// function findCenter(edges: number[][]): number {
//   // Store the degree (number of connections) of each node.
//   const degreeMap = new Map<number, number>();
//   const totalEdges = edges.length;

//   // Traverse all edges and count how many times each node appears.
//   for (const [u, v] of edges) {
//     degreeMap.set(u, (degreeMap.get(u) ?? 0) + 1);
//     degreeMap.set(v, (degreeMap.get(v) ?? 0) + 1);
//   }

//   // The center node connects to every other node, so its degree equals totalEdges (n - 1).
//   for (const [node, degree] of degreeMap.entries()) {
//     if (degree === totalEdges) {
//       return node;
//     }
//   }

//   // Unreachable for a valid star graph.
//   return -1;
// }

// Optimized Approach
function findCenter(edges: number[][]): number {
  const [firstNode, secondNode] = edges[0];
  const [otherFirst, otherSecond] = edges[1];

  // Since the center node appears in every edge, the common node
  // between the first two edges must be the center.
  if (firstNode === otherFirst || firstNode === otherSecond) {
    return firstNode;
  }

  // If firstNode is not in the second edge, secondNode must be the center.
  return secondNode;
}

// Example usage:
const edges1 = [
  [1, 2],
  [2, 3],
  [4, 2],
];
console.log(findCenter(edges1)); // Output: 2

const edges2 = [
  [1, 2],
  [5, 1],
  [1, 3],
  [1, 4],
];
console.log(findCenter(edges2)); // Output: 1
