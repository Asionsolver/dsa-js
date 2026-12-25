// 672. Bulb Switcher II

/**
There is a room with n bulbs labeled from 1 to n that all are turned on initially, and four buttons on the wall. Each of the four buttons has a different functionality where:

Button 1: Flips the status of all the bulbs.
Button 2: Flips the status of all the bulbs with even labels (i.e., 2, 4, ...).
Button 3: Flips the status of all the bulbs with odd labels (i.e., 1, 3, ...).
Button 4: Flips the status of all the bulbs with a label j = 3k + 1 where k = 0, 1, 2, ... (i.e., 1, 4, 7, 10, ...).
You must make exactly presses button presses in total. For each press, you may pick any of the four buttons to press.

Given the two integers n and presses, return the number of different possible statuses after performing all presses button presses.
*/

/**
Example 1:

Input: n = 1, presses = 1
Output: 2
Explanation: Status can be:
- [off] by pressing button 1
- [on] by pressing button 2
Example 2:

Input: n = 2, presses = 1
Output: 3
Explanation: Status can be:
- [off, off] by pressing button 1
- [on, off] by pressing button 2
- [off, on] by pressing button 3
Example 3:

Input: n = 3, presses = 1
Output: 4
Explanation: Status can be:
- [off, off, off] by pressing button 1
- [on, off, on] by pressing button 2
- [off, on, off] by pressing button 3
- [off, on, on] by pressing button 4

*/

/**
Constraints:

1 <= n <= 1000
0 <= presses <= 1000
*/

// Brute-force approach using DFS to explore all possible button press combinations and track unique bulb configurations.(TLE)
// function flipLights(n: number, presses: number): number {
//   // Store all unique final bulb configurations.
//   const uniqueStatuses = new Set<string>();

//   // Initialize all n bulbs as ON (1).
//   const bulbs = new Array<number>(n).fill(1);

//   // Flip the bulbs affected by the given button (1-indexed labels).
//   function toggleButton(button: number): void {
//     for (let i = 0; i < n; i++) {
//       const label = i + 1;
//       if (
//         button === 1 ||
//         (button === 2 && label % 2 === 0) ||
//         (button === 3 && label % 2 === 1) ||
//         (button === 4 && (label - 1) % 3 === 0)
//       ) {
//         bulbs[i] ^= 1;
//       }
//     }
//   }

//   function dfs(remainingPresses: number): void {
//     // Base case: record the final status after exact presses.
//     if (remainingPresses === 0) {
//       uniqueStatuses.add(bulbs.join(""));
//       return;
//     }

//     // Try pressing each of the 4 buttons.
//     for (let button = 1; button <= 4; button++) {
//       toggleButton(button);
//       dfs(remainingPresses - 1);

//       // Flip the same button again to restore the previous state (backtrack).
//       toggleButton(button);
//     }
//   }

//   dfs(presses);
//   return uniqueStatuses.size;
// }

// Optimized approach based on the observation of patterns in bulb configurations.
function flipLights(n: number, presses: number): number {
  // No button press means only the initial all-ON status is possible.
  if (presses === 0) {
    return 1;
  }

  // With 1 bulb, any press count >= 1 can produce both [on] and [off].
  if (n === 1) {
    return 2;
  }

  // With 2 bulbs, 1 press yields 3 statuses; 2+ presses yield all 4 statuses.
  if (n === 2) {
    return presses === 1 ? 3 : 4;
  }

  // For n >= 3, only the first 3 bulbs are independent (max 2^3 = 8 statuses).
  if (presses === 1) {
    return 4;
  }

  // With 2 presses, only the Button-4-alone pattern (100) is unreachable.
  if (presses === 2) {
    return 7;
  }

  // For 3 or more presses (both odd and even), all 8 statuses are reachable.
  return 8;
}

// Example usage:
console.log(flipLights(1, 1)); // Output: 2
console.log(flipLights(2, 1)); // Output: 3
console.log(flipLights(3, 1)); // Output: 4
