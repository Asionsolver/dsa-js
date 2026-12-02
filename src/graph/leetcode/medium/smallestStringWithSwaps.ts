// 1202. Smallest String With Swaps

/**
You are given a string s, and an array of pairs of indices in the string pairs where pairs[i] = [a, b] indicates 2 indices(0-indexed) of the string.

You can swap the characters at any pair of indices in the given pairs any number of times.

Return the lexicographically smallest string that s can be changed to after using the swaps.
*/

/**
Example 1:

Input: s = "dcab", pairs = [[0,3],[1,2]]
Output: "bacd"
Explaination: 
Swap s[0] and s[3], s = "bcad"
Swap s[1] and s[2], s = "bacd"
Example 2:

Input: s = "dcab", pairs = [[0,3],[1,2],[0,2]]
Output: "abcd"
Explaination: 
Swap s[0] and s[3], s = "bcad"
Swap s[0] and s[2], s = "acbd"
Swap s[1] and s[2], s = "abcd"
Example 3:

Input: s = "cba", pairs = [[0,1],[1,2]]
Output: "abc"
Explaination: 
Swap s[0] and s[1], s = "bca"
Swap s[1] and s[2], s = "bac"
Swap s[0] and s[1], s = "abc"

*/

/**
Constraints:

1 <= s.length <= 10^5
0 <= pairs.length <= 10^5
0 <= pairs[i][0], pairs[i][1] < s.length
s only contains lower case English letters.
*/

// BFS approach to find the lexicographically smallest string after swaps.(TLE)
// function smallestStringWithSwaps(s: string, pairs: number[][]): string {
//   // Use a Set to avoid processing the same string state multiple times.
//   const visited = new Set<string>();
//   const queue: string[] = [s];
//   visited.add(s);

//   let smallest = s;

//   // Perform BFS to explore all reachable string states.
//   while (queue.length > 0) {
//     const curr = queue.shift()!;

//     // Update the lexicographically smallest string found so far.
//     if (curr < smallest) {
//       smallest = curr;
//     }

//     // Try swapping every given pair of indices.
//     for (const [a, b] of pairs) {
//       if (curr[a] === curr[b]) continue;

//       const chars = curr.split("");
//       const temp = chars[a];
//       chars[a] = chars[b];
//       chars[b] = temp;
//       const nextStr = chars.join("");

//       // If this state hasn't been visited yet, add it to the queue.
//       if (!visited.has(nextStr)) {
//         visited.add(nextStr);
//         queue.push(nextStr);
//       }
//     }
//   }

//   return smallest;
// }

// O(n log n) approach using Union-Find (Disjoint Set Union) to find the lexicographically smallest string after swaps.
function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;

  // Initialize parent and rank arrays for Union-Find (Disjoint Set Union).
  const parent = new Array<number>(n);
  const rank = new Array<number>(n).fill(0);

  for (let i = 0; i < n; i++) {
    parent[i] = i;
  }

  // Find the root parent of a node with path compression.
  function find(x: number): number {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  // Merge two sets using union by rank to keep the tree flat.
  function union(a: number, b: number): void {
    const rootA = find(a);
    const rootB = find(b);

    if (rootA === rootB) return;

    if (rank[rootA] < rank[rootB]) {
      parent[rootA] = rootB;
    } else if (rank[rootA] > rank[rootB]) {
      parent[rootB] = rootA;
    } else {
      parent[rootB] = rootA;
      rank[rootA]++;
    }
  }

  // Connect all index pairs into the same component.
  for (const [a, b] of pairs) {
    union(a, b);
  }

  // Group indices by their component root; iterating 0..n-1 keeps indices sorted.
  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    if (!groups.has(root)) {
      groups.set(root, []);
    }
    groups.get(root)!.push(i);
  }

  const result = new Array<string>(n);

  // For each connected component, sort its characters and place them back.
  for (const indices of groups.values()) {
    const chars = indices.map((idx) => s[idx]);
    chars.sort();

    for (let k = 0; k < indices.length; k++) {
      result[indices[k]] = chars[k];
    }
  }

  return result.join("");
}

// Example usage:
const s1 = "dcab";
const pairs1 = [
  [0, 3],
  [1, 2],
];
console.log(smallestStringWithSwaps(s1, pairs1)); // Output: "bacd"

const s2 = "dcab";
const pairs2 = [
  [0, 3],
  [1, 2],
  [0, 2],
];
console.log(smallestStringWithSwaps(s2, pairs2)); // Output: "abcd"

const s3 = "cba";
const pairs3 = [
  [0, 1],
  [1, 2],
];
console.log(smallestStringWithSwaps(s3, pairs3)); // Output: "abc"
