//

/**
You are given an integer array nums.

You are allowed to replace at most one element in the array with any other integer value of your choice.

Return the length of the longest non-decreasing subarray that can be obtained after performing at most one replacement.

An array is said to be non-decreasing if each element is greater than or equal to its previous one (if it exists).


*/

/**
Example 1:

Input: nums = [1,2,3,1,2]

Output: 4

Explanation:

Replacing nums[3] = 1 with 3 gives the array [1, 2, 3, 3, 2].

The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.

Example 2:

Input: nums = [2,2,2,2,2]

Output: 5

Explanation:

All elements in nums are equal, so it is already non-decreasing and the entire nums forms a subarray of length 5.

 
*/

/**
Constraints:

1 <= nums.length <= 105
-109 <= nums[i] <= 109​​​​​​​
*/

// Brute force approach: Try replacing each element with its left or right neighbor and check the length of the longest non-decreasing subarray.(TLE)
// function getLongestNonDecreasingLength(nums: number[]): number {
//   let maxLen = 1;
//   let currentLen = 1;

//   for (let i = 1; i < nums.length; i++) {
//     // Extend the current non-decreasing subarray if the order is maintained.
//     if (nums[i] >= nums[i - 1]) {
//       currentLen++;
//     } else {
//       currentLen = 1;
//     }

//     if (currentLen > maxLen) {
//       maxLen = currentLen;
//     }
//   }

//   return maxLen;
// }

// function longestSubarray(nums: number[]): number {
//   const n = nums.length;
//   if (n <= 1) {
//     return n;
//   }

//   // First, find the longest non-decreasing subarray without any replacement.
//   let maxLen = getLongestNonDecreasingLength(nums);

//   for (let i = 0; i < n; i++) {
//     const originalValue = nums[i];

//     // Try replacing nums[i] with its left neighbor to extend or bridge from the left.
//     if (i > 0) {
//       nums[i] = nums[i - 1];
//       maxLen = Math.max(maxLen, getLongestNonDecreasingLength(nums));
//     }

//     // Try replacing nums[i] with its right neighbor to extend or bridge to the right.
//     if (i < n - 1) {
//       nums[i] = nums[i + 1];
//       maxLen = Math.max(maxLen, getLongestNonDecreasingLength(nums));
//     }

//     // Restore the original value before moving to the next index.
//     nums[i] = originalValue;
//   }

//   return maxLen;
// }

// Example usage:

// Optimized approach: Use two arrays to store the lengths of the longest non-decreasing subarrays ending at each index and starting at each index. Then, evaluate the maximum length achievable by replacing each element.
function longestSubarray(nums: number[]): number {
  const n = nums.length;

  // A single element always forms a non-decreasing subarray of length 1.
  if (n === 1) {
    return 1;
  }

  // left[i] stores the length of the longest non-decreasing subarray ending at index i.
  const left = new Array<number>(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (nums[i] >= nums[i - 1]) {
      left[i] = left[i - 1] + 1;
    }
  }

  // right[i] stores the length of the longest non-decreasing subarray starting at index i.
  const right = new Array<number>(n).fill(1);
  for (let i = n - 2; i >= 0; i--) {
    if (nums[i] <= nums[i + 1]) {
      right[i] = right[i + 1] + 1;
    }
  }

  // Initialize maxLen with the best length achievable without any replacement.
  let maxLen = 1;
  for (let i = 0; i < n; i++) {
    maxLen = Math.max(maxLen, left[i]);
  }

  // Evaluate the maximum length obtained by replacing each element nums[i].
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      // Replace the first element to match nums[1] and extend the right subarray.
      maxLen = Math.max(maxLen, 1 + right[1]);
    } else if (i === n - 1) {
      // Replace the last element to match nums[n - 2] and extend the left subarray.
      maxLen = Math.max(maxLen, left[n - 2] + 1);
    } else if (nums[i - 1] <= nums[i + 1]) {
      // Bridge both left and right subarrays when nums[i - 1] <= nums[i + 1].
      maxLen = Math.max(maxLen, left[i - 1] + 1 + right[i + 1]);
    } else {
      // Otherwise, extend either the left subarray or the right subarray independently.
      maxLen = Math.max(maxLen, left[i - 1] + 1, 1 + right[i + 1]);
    }
  }

  return maxLen;
}

const nums1 = [1, 2, 3, 1, 2];
console.log(longestSubarray(nums1)); // Output: 4

const nums2 = [2, 2, 2, 2, 2];
console.log(longestSubarray(nums2)); // Output: 5
