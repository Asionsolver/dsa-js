// 3894. Traffic Signal Color

/**
You are given an integer timer representing the remaining time (in seconds) on a traffic signal.

The signal follows these rules:

If timer == 0, the signal is "Green"
If timer == 30, the signal is "Orange"
If 30 < timer <= 90, the signal is "Red"
Return the current state of the signal. If none of the above conditions are met, return "Invalid".
*/

/**
Example 1:

Input: timer = 60

Output: "Red"

Explanation:

Since timer = 60, and 30 < timer <= 90, the answer is "Red".

Example 2:

Input: timer = 5

Output: "Invalid"

Explanation:

Since timer = 5, it does not satisfy any of the given conditions, the answer is "Invalid".
*/

/**
Constraints:

0 <= timer <= 1000
*/

// Brute Force Approach
// function trafficSignal(timer: number): string {
//   // Check exact match for Green signal.
//   if (timer === 0) {
//     return "Green";
//   }

//   // Check exact match for Orange signal.
//   if (timer === 30) {
//     return "Orange";
//   }

//   // Exhaustively check every integer in the valid Red range (31 to 90).
//   for (let second = 31; second <= 90; second++) {
//     // Return Red as soon as timer matches a second in the range.
//     if (timer === second) {
//       return "Red";
//     }
//   }

//   // Return Invalid if none of the valid conditions matched.
//   return "Invalid";
// }

// Optimize Approach
function trafficSignal(timer: number): string {
  // Check exact match for Green signal.
  if (timer === 0) {
    return "Green";
  }

  // Check exact match for Orange signal.
  if (timer === 30) {
    return "Orange";
  }

  // Exhaustively check every integer in the valid Red range (31 to 90).
  for (let second = 31; second <= 90; second++) {
    // Return Red as soon as timer matches a second in the range.
    if (timer === second) {
      return "Red";
    }
  }

  // Return Invalid if none of the valid conditions matched.
  return "Invalid";
}
// Example Usages
console.log(trafficSignal(60)); // Output: "Red"
console.log(trafficSignal(5)); // Output: "Invalid"
console.log(trafficSignal(0)); // Output: "Green"
console.log(trafficSignal(30)); // Output: "Orange"
console.log(trafficSignal(91)); // Output: "Invalid"
