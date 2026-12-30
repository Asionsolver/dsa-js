// 2053. Kth Distinct String in an Array

/**
A distinct string is a string that is present only once in an array.

Given an array of strings arr, and an integer k, return the kth distinct string present in arr. If there are fewer than k distinct strings, return an empty string "".

Note that the strings are considered in the order in which they appear in the array.
*/

/**

Example 1:

Input: arr = ["d","b","c","b","c","a"], k = 2
Output: "a"
Explanation:
The only distinct strings in arr are "d" and "a".
"d" appears 1st, so it is the 1st distinct string.
"a" appears 2nd, so it is the 2nd distinct string.
Since k == 2, "a" is returned. 
Example 2:

Input: arr = ["aaa","aa","a"], k = 1
Output: "aaa"
Explanation:
All strings in arr are distinct, so the 1st string "aaa" is returned.
Example 3:

Input: arr = ["a","b","a"], k = 3
Output: ""
Explanation:
The only distinct string is "b". Since there are fewer than 3 distinct strings, we return an empty string "".
*/

/**
Constraints:

1 <= k <= arr.length <= 1000
1 <= arr[i].length <= 5
arr[i] consists of lowercase English letters.
*/

// Brute force solution with O(n^2) time complexity and O(1) space complexity
// function kthDistinct(arr: string[], k: number): string {
//   // Track how many distinct strings have been found so far.
//   let distinctCount = 0;

//   for (let i = 0; i < arr.length; i++) {
//     let isDistinct = true;

//     // Scan the entire array to check if arr[i] appears at any other index.
//     for (let j = 0; j < arr.length; j++) {
//       if (i !== j && arr[i] === arr[j]) {
//         isDistinct = false;
//         // Stop early once a duplicate is found.
//         break;
//       }
//     }

//     // Increment count if the current string appears only once.
//     if (isDistinct) {
//       distinctCount++;

//       // Return immediately when we reach the kth distinct string.
//       if (distinctCount === k) {
//         return arr[i];
//       }
//     }
//   }

//   // Return an empty string if fewer than k distinct strings exist.
//   return "";
// }

// Optimized solution with O(n) time complexity and O(n) space complexity
function kthDistinct(arr: string[], k: number): string {
  // Store the frequency of each string for O(1) average lookup.
  const frequencyMap = new Map<string, number>();

  // First pass: count how many times each string appears in the array.
  for (const str of arr) {
    const currentCount = frequencyMap.get(str) ?? 0;
    frequencyMap.set(str, currentCount + 1);
  }

  // Track the number of distinct strings seen in original order.
  let distinctCount = 0;

  // Second pass: traverse in original order to find the kth distinct string.
  for (const str of arr) {
    // Only strings with frequency exactly 1 are distinct.
    if (frequencyMap.get(str) === 1) {
      distinctCount++;

      // Return immediately once the kth distinct string is found.
      if (distinctCount === k) {
        return str;
      }
    }
  }

  // Return an empty string if there are fewer than k distinct strings.
  return "";
}

// Example usage:
const arr1 = ["d", "b", "c", "b", "c", "a"];
const k1 = 2;
console.log(kthDistinct(arr1, k1)); // Output: "a"

const arr2 = ["aaa", "aa", "a"];
const k2 = 1;
console.log(kthDistinct(arr2, k2)); // Output: "aaa"

const arr3 = ["a", "b", "a"];
const k3 = 3;
console.log(kthDistinct(arr3, k3)); // Output: ""
