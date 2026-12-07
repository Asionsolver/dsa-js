// 2086. Minimum Number of Food Buckets to Feed the Hamsters

/**
You are given a 0-indexed string hamsters where hamsters[i] is either:

'H' indicating that there is a hamster at index i, or
'.' indicating that index i is empty.
You will add some number of food buckets at the empty indices in order to feed the hamsters. A hamster can be fed if there is at least one food bucket to its left or to its right. More formally, a hamster at index i can be fed if you place a food bucket at index i - 1 and/or at index i + 1.

Return the minimum number of food buckets you should place at empty indices to feed all the hamsters or -1 if it is impossible to feed all of them.


*/

/**
Example 1:


Input: hamsters = "H..H"
Output: 2
Explanation: We place two food buckets at indices 1 and 2.
It can be shown that if we place only one food bucket, one of the hamsters will not be fed.
Example 2:


Input: hamsters = ".H.H."
Output: 1
Explanation: We place one food bucket at index 2.
Example 3:


Input: hamsters = ".HHH."
Output: -1
Explanation: If we place a food bucket at every empty index as shown, the hamster at index 2 will not be able to eat.
*/

/**
Constraints:

1 <= hamsters.length <= 105
hamsters[i] is either'H' or '.'.
*/

// Brute force recursive solution with backtracking to find the minimum number of food buckets needed to feed all hamsters.(TLE)
// function minimumBuckets(hamsters: string): number {
//   const chars = hamsters.split("");
//   const n = chars.length;

//   function solve(index: number, bucketsUsed: number): number {
//     // Base case: all indices have been processed.
//     if (index === n) {
//       return bucketsUsed;
//     }

//     // If the current position is empty or already has a bucket, move forward.
//     if (chars[index] !== "H") {
//       return solve(index + 1, bucketsUsed);
//     }

//     // Check if this hamster is already fed by a bucket on its left.
//     if (index > 0 && chars[index - 1] === "B") {
//       return solve(index + 1, bucketsUsed);
//     }

//     let minBuckets = Infinity;

//     // Choice 1: Try placing a food bucket on the left (index - 1).
//     if (index > 0 && chars[index - 1] === ".") {
//       chars[index - 1] = "B";
//       minBuckets = Math.min(minBuckets, solve(index + 1, bucketsUsed + 1));
//       // Backtrack to restore the original state before trying the next choice.
//       chars[index - 1] = ".";
//     }

//     // Choice 2: Try placing a food bucket on the right (index + 1).
//     if (index + 1 < n && chars[index + 1] === ".") {
//       chars[index + 1] = "B";
//       minBuckets = Math.min(minBuckets, solve(index + 1, bucketsUsed + 1));
//       // Backtrack to restore the original state.
//       chars[index + 1] = ".";
//     }

//     return minBuckets;
//   }

//   const result = solve(0, 0);
//   return result === Infinity ? -1 : result;
// }

// Optimized greedy solution to find the minimum number of food buckets needed to feed all hamsters.
function minimumBuckets(hamsters: string): number {
  const n = hamsters.length;
  let buckets = 0;

  // Track the index of the most recently placed food bucket.
  let lastBucketIndex = -1;

  for (let i = 0; i < n; i++) {
    // Only take action when we encounter a hamster.
    if (hamsters[i] === "H") {
      // If a bucket was already placed immediately to the left, this hamster is already fed.
      if (i > 0 && lastBucketIndex === i - 1) {
        continue;
      }

      // Greedily try placing a bucket on the right first so it can also feed a hamster at i + 2.
      if (i + 1 < n && hamsters[i + 1] === ".") {
        buckets++;
        lastBucketIndex = i + 1;
      }
      // If the right side is unavailable, fall back to placing a bucket on the left.
      else if (i - 1 >= 0 && hamsters[i - 1] === ".") {
        buckets++;
        lastBucketIndex = i - 1;
      }
      // Neither side is empty, so it is impossible to feed this hamster.
      else {
        return -1;
      }
    }
  }

  return buckets;
}
// Example usage:
console.log(minimumBuckets("H..H")); // Output: 2
console.log(minimumBuckets(".H.H.")); // Output: 1
console.log(minimumBuckets(".HHH.")); // Output: -1
