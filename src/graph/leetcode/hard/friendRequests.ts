// 2076. Process Restricted Friend Requests

/**
You are given an integer n indicating the number of people in a network. Each person is labeled from 0 to n - 1.

You are also given a 0-indexed 2D integer array restrictions, where restrictions[i] = [xi, yi] means that person xi and person yi cannot become friends, either directly or indirectly through other people.

Initially, no one is friends with each other. You are given a list of friend requests as a 0-indexed 2D integer array requests, where requests[j] = [uj, vj] is a friend request between person uj and person vj.

A friend request is successful if uj and vj can be friends. Each friend request is processed in the given order (i.e., requests[j] occurs before requests[j + 1]), and upon a successful request, uj and vj become direct friends for all future friend requests.

Return a boolean array result, where each result[j] is true if the jth friend request is successful or false if it is not.

Note: If uj and vj are already direct friends, the request is still successful.
*/

/**
Example 1:

Input: n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]
Output: [true,false]
Explanation:
Request 0: Person 0 and person 2 can be friends, so they become direct friends. 
Request 1: Person 2 and person 1 cannot be friends since person 0 and person 1 would be indirect friends (1--2--0).
Example 2:

Input: n = 3, restrictions = [[0,1]], requests = [[1,2],[0,2]]
Output: [true,false]
Explanation:
Request 0: Person 1 and person 2 can be friends, so they become direct friends.
Request 1: Person 0 and person 2 cannot be friends since person 0 and person 1 would be indirect friends (0--2--1).
Example 3:

Input: n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
Output: [true,false,true,false]
Explanation:
Request 0: Person 0 and person 4 can be friends, so they become direct friends.
Request 1: Person 1 and person 2 cannot be friends since they are directly restricted.
Request 2: Person 3 and person 1 can be friends, so they become direct friends.
Request 3: Person 3 and person 4 cannot be friends since person 0 and person 1 would be indirect friends (0--4--3--1).
*/

/** 
Constraints:

2 <= n <= 1000
0 <= restrictions.length <= 1000
restrictions[i].length == 2
0 <= xi, yi <= n - 1
xi != yi
1 <= requests.length <= 1000
requests[j].length == 2
0 <= uj, vj <= n - 1
uj != vj
*/

// Optimized solution: 
// const friendRequests = function (
//   n: number,
//   restrictions: number[][],
//   requests: number[][],
// ): boolean[] {
//   // Initialize Disjoint Set Union (DSU) arrays
//   const parent = new Int32Array(n);
//   const rank = new Int32Array(n);
//   for (let i = 0; i < n; i++) {
//     parent[i] = i;
//   }

//   // Find with path compression
//   function find(x: number): number {
//     if (parent[x] !== x) {
//       parent[x] = find(parent[x]);
//     }
//     return parent[x];
//   }

//   // Union by rank
//   function union(x: number, y: number): void {
//     const rootX = find(x);
//     const rootY = find(y);
//     if (rootX !== rootY) {
//       if (rank[rootX] > rank[rootY]) {
//         parent[rootY] = rootX;
//       } else if (rank[rootX] < rank[rootY]) {
//         parent[rootX] = rootY;
//       } else {
//         parent[rootY] = rootX;
//         rank[rootX]++;
//       }
//     }
//   }

//   const result: boolean[] = [];

//   // Process each friend request
//   for (let i = 0; i < requests.length; i++) {
//     const u = requests[i][0];
//     const v = requests[i][1];

//     const rootU = find(u);
//     const rootV = find(v);

//     // If they are already in the same set, they are already friends
//     if (rootU === rootV) {
//       result.push(true);
//       continue;
//     }

//     let isValid = true;

//     // Check against all restrictions
//     for (let j = 0; j < restrictions.length; j++) {
//       const x = restrictions[j][0];
//       const y = restrictions[j][1];

//       const rootX = find(x);
//       const rootY = find(y);

//       // If grouping rootU and rootV merges the restricted groups rootX and rootY
//       if (
//         (rootX === rootU && rootY === rootV) ||
//         (rootX === rootV && rootY === rootU)
//       ) {
//         isValid = false;
//         break;
//       }
//     }

//     if (isValid) {
//       union(rootU, rootV);
//       result.push(true);
//     } else {
//       result.push(false);
//     }
//   }

//   return result;
// };

// More optimized solution: Disjoint Set Union (DSU) with bitwise operations to handle restrictions efficiently 
function friendRequests(
  n: number,
  restrictions: number[][],
  requests: number[][],
): boolean[] {
  const m = requests.length;
  if (restrictions.length === 0) {
    return new Array<boolean>(m).fill(true);
  }

  // (n + 31) / 32 32-bit integers are sufficient to represent each set of nodes (at most 32 if n <= 1000).
  const words = (n + 31) >> 5;
  const parent = new Int32Array(n);
  const size = new Int32Array(n);
  const members = new Int32Array(n * words);
  const enemies = new Int32Array(n * words);

  for (let i = 0; i < n; i++) {
    parent[i] = i;
    size[i] = 1;
    members[i * words + (i >> 5)] = 1 << (i & 31);
  }

  // Setting the enemy list (restrictions) in a BitSet
  for (let i = 0; i < restrictions.length; i++) {
    const x = restrictions[i][0];
    const y = restrictions[i][1];
    enemies[x * words + (y >> 5)] |= 1 << (y & 31);
    enemies[y * words + (x >> 5)] |= 1 << (x & 31);
  }

  const result = new Array<boolean>(m);

  for (let i = 0; i < m; i++) {
    let ru = requests[i][0];
    let rv = requests[i][1];

    // Iterative find with path halving
    while (parent[ru] !== ru) {
      parent[ru] = parent[parent[ru]];
      ru = parent[ru];
    }
    while (parent[rv] !== rv) {
      parent[rv] = parent[parent[rv]];
      rv = parent[rv];
    }

    if (ru === rv) {
      result[i] = true;
      continue;
    }

    const offU = ru * words;
    const offV = rv * words;
    let conflict = false;

    // O(n / 32) bitwise check: whether the enemies of u are in the group of v
    for (let k = 0; k < words; k++) {
      if ((enemies[offU + k] & members[offV + k]) !== 0) {
        conflict = true;
        break;
      }
    }

    if (conflict) {
      result[i] = false;
    } else {
      // Union by size: Merging a smaller group into a larger group
      let targetOff: number;
      let srcOff: number;
      if (size[ru] < size[rv]) {
        parent[ru] = rv;
        size[rv] += size[ru];
        targetOff = offV;
        srcOff = offU;
      } else {
        parent[rv] = ru;
        size[ru] += size[rv];
        targetOff = offU;
        srcOff = offV;
      }

      // Combining the members and enemies of two groups
      for (let k = 0; k < words; k++) {
        members[targetOff + k] |= members[srcOff + k];
        enemies[targetOff + k] |= enemies[srcOff + k];
      }
      result[i] = true;
    }
  }

  return result;
}
console.log(
  friendRequests(
    3,
    [[0, 1]],
    [
      [1, 2],
      [0, 2],
    ],
  ),
); // Output: [true, false]

console.log(
  friendRequests(
    5,
    [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    [
      [0, 4],
      [1, 2],
      [3, 1],
      [3, 4],
    ],
  ),
); // Output: [true, false, true, false]
