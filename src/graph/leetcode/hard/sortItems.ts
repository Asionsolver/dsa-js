// 1203. Sort Items by Groups Respecting Dependencies

/**
There are n items each belonging to zero or one of m groups where group[i] is the group that the i-th item belongs to and it's equal to -1 if the i-th item belongs to no group. The items and the groups are zero indexed. A group can have no item belonging to it.

Return a sorted list of the items such that:

The items that belong to the same group are next to each other in the sorted list.
There are some relations between these items where beforeItems[i] is a list containing all the items that should come before the i-th item in the sorted array (to the left of the i-th item).
Return any solution if there is more than one solution and return an empty list if there is no solution.
*/
/** 


Example 1:



Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
Output: [6,3,4,1,5,2,0,7]
Example 2:

Input: n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3],[],[4],[]]
Output: []
Explanation: This is the same as example 1 except that 4 needs to be before 6 in the sorted list.

*/

/** 

Constraints:

1 <= m <= n <= 3 * 104
group.length == beforeItems.length == n
-1 <= group[i] <= m - 1
0 <= beforeItems[i].length <= n - 1
0 <= beforeItems[i][j] <= n - 1
i != beforeItems[i][j]
beforeItems[i] does not contain duplicates elements.

*/

// Brute force approach: Backtracking with validation of both dependency and group contiguity rules. This approach generates all permutations of items and checks if they satisfy the constraints. It is not efficient for large n due to factorial time complexity.
// function sortItems(
//   n: number,
//   m: number,
//   group: number[],
//   beforeItems: number[][],
// ): number[] {
//   const visited = new Array(n).fill(false);
//   const currentOrder: number[] = [];

//   // Check if a complete permutation satisfies both dependency and group contiguity rules.
//   const isValid = (order: number[]): boolean => {
//     const position = new Array(n);
//     for (let i = 0; i < n; i++) {
//       position[order[i]] = i;
//     }

//     // Verify all item dependencies (prev must appear before curr).
//     for (let curr = 0; curr < n; curr++) {
//       for (const prev of beforeItems[curr]) {
//         if (position[prev] > position[curr]) {
//           return false;
//         }
//       }
//     }

//     // Verify that items of the same group (except -1) stay contiguous.
//     const seenGroups = new Set<number>();
//     let prevGroup = -1;

//     for (const item of order) {
//       const currGroup = group[item];
//       if (currGroup !== -1) {
//         if (currGroup !== prevGroup && seenGroups.has(currGroup)) {
//           return false;
//         }
//         seenGroups.add(currGroup);
//       }
//       prevGroup = currGroup;
//     }

//     return true;
//   };

//   // Generate permutations recursively using backtracking.
//   const backtrack = (): number[] | null => {
//     if (currentOrder.length === n) {
//       return isValid(currentOrder) ? [...currentOrder] : null;
//     }

//     for (let i = 0; i < n; i++) {
//       if (visited[i]) continue;

//       visited[i] = true;
//       currentOrder.push(i);

//       const result = backtrack();
//       if (result !== null) return result;

//       // Undo the choice to try the next candidate.
//       currentOrder.pop();
//       visited[i] = false;
//     }

//     return null;
//   };

//   return backtrack() ?? [];
// }

// Optimized approach: Topological Sort with Grouping
function sortItems(
  n: number,
  m: number,
  group: number[],
  beforeItems: number[][],
): number[] {
  // Assign a unique group ID to each item that does not belong to any group (-1).
  let totalGroups = m;
  const itemGroup = [...group];
  for (let i = 0; i < n; i++) {
    if (itemGroup[i] === -1) {
      itemGroup[i] = totalGroups++;
    }
  }

  // Build adjacency lists and indegree arrays for both the item graph and the group graph.
  const itemGraph: number[][] = Array.from({ length: n }, () => []);
  const itemIndegree: number[] = new Array(n).fill(0);

  const groupGraph: number[][] = Array.from({ length: totalGroups }, () => []);
  const groupIndegree: number[] = new Array(totalGroups).fill(0);

  for (let curr = 0; curr < n; curr++) {
    for (const prev of beforeItems[curr]) {
      // Add a directed edge from the prerequisite item to the current item.
      itemGraph[prev].push(curr);
      itemIndegree[curr]++;

      // If items belong to different groups, add a dependency edge between their groups.
      if (itemGroup[prev] !== itemGroup[curr]) {
        groupGraph[itemGroup[prev]].push(itemGroup[curr]);
        groupIndegree[itemGroup[curr]]++;
      }
    }
  }

  // Helper function to perform Topological Sort using Kahn's Algorithm (BFS).
  const topologicalSort = (graph: number[][], indegree: number[]): number[] => {
    const queue: number[] = [];
    for (let i = 0; i < indegree.length; i++) {
      if (indegree[i] === 0) {
        queue.push(i);
      }
    }

    const result: number[] = [];
    // Use a head pointer to achieve O(1) dequeue instead of O(n) array shift.
    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];
      result.push(node);

      for (const neighbor of graph[node]) {
        indegree[neighbor]--;
        if (indegree[neighbor] === 0) {
          queue.push(neighbor);
        }
      }
    }

    // If not all nodes are visited, a cycle exists; return an empty array.
    return result.length === graph.length ? result : [];
  };

  // Find valid topological orderings for both items and groups.
  const itemOrder = topologicalSort(itemGraph, itemIndegree);
  if (itemOrder.length === 0) return [];

  const groupOrder = topologicalSort(groupGraph, groupIndegree);
  if (groupOrder.length === 0) return [];

  // Place sorted items into group buckets while preserving their relative topological order.
  const groupedItems: number[][] = Array.from(
    { length: totalGroups },
    () => [],
  );
  for (const item of itemOrder) {
    groupedItems[itemGroup[item]].push(item);
  }

  // Concatenate items from each group according to the valid group order.
  const answer: number[] = [];
  for (const g of groupOrder) {
    for (const item of groupedItems[g]) {
      answer.push(item);
    }
  }

  return answer;
}

// Example usage:
const n = 8;
const m = 2;
const group = [-1, -1, 1, 0, 0, 1, 0, -1];
const beforeItems = [[], [6], [5], [6], [3, 6], [], [], []];

const result = sortItems(n, m, group, beforeItems);
console.log(result); // Output: A valid sorted order or an empty array if no solution exists.

const n2 = 8;
const m2 = 2;
const group2 = [-1, -1, 1, 0, 0, 1, 0, -1];
const beforeItems2 = [[], [6], [5], [6], [3], [], [4], []];

const result2 = sortItems(n2, m2, group2, beforeItems2);
console.log(result2); // Output: [] since no valid order exists.
