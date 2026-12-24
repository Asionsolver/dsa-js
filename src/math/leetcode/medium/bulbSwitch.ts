// 319. Bulb Switcher

/**
There are n bulbs that are initially off. You first turn on all the bulbs, then you turn off every second bulb.

On the third round, you toggle every third bulb (turning on if it's off or turning off if it's on). For the ith round, you toggle every i bulb. For the nth round, you only toggle the last bulb.

Return the number of bulbs that are on after n rounds.
*/

/**
Example 1:


Input: n = 3
Output: 1
Explanation: At first, the three bulbs are [off, off, off].
After the first round, the three bulbs are [on, on, on].
After the second round, the three bulbs are [on, off, on].
After the third round, the three bulbs are [on, off, off]. 
So you should return 1 because there is only one bulb is on.
Example 2:

Input: n = 0
Output: 0
Example 3:

Input: n = 1
Output: 1

*/

/**
Constraints:

0 <= n <= 109
*/

// Brute force approach: Simulate the toggling of bulbs for each round and count the number of bulbs that are on after all rounds.(TLE)
// function bulbSwitch(n: number): number {
//     let onCount = 0;

//     // Check each bulb one by one without storing an array in memory.
//     for (let bulb = 1; bulb <= n; bulb++) {
//         let isOn = false;

//         // Toggle the current bulb in every round that divides its position.
//         for (let round = 1; round <= bulb; round++) {
//             if (bulb % round === 0) {
//                 isOn = !isOn;
//             }
//         }

//         // Increment count if the bulb remains on after all rounds.
//         if (isOn) {
//             onCount++;
//         }
//     }

//     return onCount;
// }

// Optimize Approach: The bulbs that remain on after all rounds are those whose positions are perfect squares. This is because only perfect square numbers have an odd number of divisors, leading to the bulb being toggled an odd number of times (and thus remaining on). Therefore, the number of bulbs that are on after n rounds is equal to the largest integer k such that k^2 <= n, which is simply the integer part of the square root of n.
function bulbSwitch(n: number): number {
  return Math.floor(Math.sqrt(n));
}

// Example usage:
console.log(bulbSwitch(3)); // Output: 1
console.log(bulbSwitch(0)); // Output: 0
console.log(bulbSwitch(1)); // Output: 1
console.log(bulbSwitch(4)); // Output: 2
console.log(bulbSwitch(10)); // Output: 3
