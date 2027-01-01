// 278. First Bad Version

/**

You are a product manager and currently leading a team to develop a new product. Unfortunately, the latest version of your product fails the quality check. Since each version is developed based on the previous version, all the versions after a bad version are also bad.

Suppose you have n versions [1, 2, ..., n] and you want to find out the first bad one, which causes all the following ones to be bad.

You are given an API bool isBadVersion(version) which returns whether version is bad. Implement a function to find the first bad version. You should minimize the number of calls to the API.
*/

/**
Example 1:

Input: n = 5, bad = 4
Output: 4
Explanation:
call isBadVersion(3) -> false
call isBadVersion(5) -> true
call isBadVersion(4) -> true
Then 4 is the first bad version.
Example 2:

Input: n = 1, bad = 1
Output: 1

*/

/**
Constraints:

1 <= bad <= n <= 231 - 1
*/

/**
 * The knows API is defined in the parent class Relation.
 * isBadVersion(version: number): boolean {
 *     ...
 * };
 */

// Brute Force Approach:(TLE)
// var solution = function (isBadVersion: (version: number) => boolean) {
//   return function (n: number): number {
//     // Check every version sequentially from 1 to n.
//     for (let version = 1; version <= n; version++) {
//       // Return the very first version that is reported as bad.
//       if (isBadVersion(version)) {
//         return version;
//       }
//     }

//     // Fallback return for TypeScript safety (guaranteed by constraints to never hit).
//     return n;
//   };
// };

/**
 * The knows API is defined in the parent class Relation.
 * isBadVersion(version: number): boolean {
 *     ...
 * };
 */

// Optimized Approach: (Binary Search)
var solution = function (isBadVersion: (version: number) => boolean) {
  return function (n: number): number {
    // Initialize the search range from version 1 to n.
    let left = 1;
    let right = n;

    // Narrow down the range until left and right converge on the first bad version.
    while (left < right) {
      // Calculate mid safely to avoid potential integer overflow.
      const mid = left + Math.floor((right - left) / 2);

      // If mid is bad, the first bad version is mid or somewhere to its left.
      if (isBadVersion(mid)) {
        right = mid;
      } else {
        // If mid is good, all versions up to mid are good; search the right half.
        left = mid + 1;
      }
    }

    // At this point left === right, pointing directly to the first bad version.
    return left;
  };
};
// Example usage:
const isBadVersion = (version: number) => version >= 4;
const firstBadVersion = solution(isBadVersion);
console.log(firstBadVersion(5)); // Output: 4

const isBadVersion2 = (version: number) => version >= 1;
const firstBadVersion2 = solution(isBadVersion2);
console.log(firstBadVersion2(1)); // Output: 1
