// 3964. Minimum Lights to Illuminate a Road

/**
You are given an integer array lights of length n, representing positions 0 through n - 1 on a road.

For each position i:

If lights[i] = v, where v > 0, there is a working bulb at position i that illuminates every position from max(0, i - v) to min(n - 1, i + v), inclusive.
If lights[i] = 0, there is no working bulb at position i.
A position is visible if it is illuminated by at least one working bulb.

You may install additional bulbs at any positions. Each additional bulb installed at position j illuminates positions from max(0, j - 1) to min(n - 1, j + 1), inclusive.

Return the minimum number of additional bulbs required to make every position on the road visible.
*/

/**
Example 1:

Input: lights = [0,0,0,0]

Output: 2

Explanation:

One optimal placement is:

Install an additional bulb at position 1, illuminating positions [0, 1, 2].
Install an additional bulb at position 3, illuminating positions [2, 3].
Therefore, the minimum number of additional bulbs required is 2.

Example 2:

Input: lights = [0,0,0,2,0]

Output: 1

Explanation:

Since lights[3] = 2, the working bulb at position 3 illuminates positions [1, 2, 3, 4].
Installing an additional bulb at position 1 illuminates positions [0, 1, 2], making every position visible.
Therefore, the minimum number of additional bulbs required is 1.
 
*/

/**
Constraints:

1 <= n == lights.length <= 105
0 <= lights[i] <= n
*/

// Brute force approach: O(n^2) time complexity, O(n) space complexity(TLE)
// function minLights(lights: number[]): number {
//   const n = lights.length;

//   // Track which positions are already illuminated by existing working bulbs.
//   const isLit: boolean[] = new Array(n).fill(false);

//   for (let i = 0; i < n; i++) {
//     if (lights[i] > 0) {
//       // Clamp the illumination range within road boundaries [0, n - 1].
//       const start = Math.max(0, i - lights[i]);
//       const end = Math.min(n - 1, i + lights[i]);

//       // Mark every position within this bulb's range as illuminated.
//       for (let j = start; j <= end; j++) {
//         isLit[j] = true;
//       }
//     }
//   }

//   let addedBulbs = 0;
//   let i = 0;

//   while (i < n) {
//     // If position i is dark, place a new bulb at i + 1 to cover [i, i + 1, i + 2].
//     if (!isLit[i]) {
//       addedBulbs++;
//       i += 3;
//     } else {
//       i++;
//     }
//   }

//   return addedBulbs;
// }

function minLights(lights: number[]): number {
  const n = lights.length;

  // Use a difference array of size n + 1 to mark range boundaries in O(1) time.
  const diff: number[] = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    if (lights[i] > 0) {
      const start = Math.max(0, i - lights[i]);
      const end = Math.min(n - 1, i + lights[i]);

      // Increment at start and decrement right after end to represent the lit interval [start, end].
      diff[start] += 1;
      diff[end + 1] -= 1;
    }
  }

  let activeBulbs = 0;
  let coveredUntil = -1;
  let addedBulbs = 0;

  for (let i = 0; i < n; i++) {
    // Compute the running count of existing bulbs illuminating position i.
    activeBulbs += diff[i];

    // If position i is dark and not covered by a previously added bulb, install one at min(n - 1, i + 1).
    if (activeBulbs === 0 && i > coveredUntil) {
      addedBulbs++;
      // A bulb at i + 1 illuminates positions [i, i + 1, i + 2].
      coveredUntil = i + 2;
    }
  }

  return addedBulbs;
}
// Example usage:
console.log(minLights([0, 0, 0, 0])); // Output: 2
console.log(minLights([0, 0, 0, 2, 0])); // Output: 1
