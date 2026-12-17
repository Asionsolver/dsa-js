// 3872. Longest Arithmetic Sequence After Changing At Most One Element

/**
You are given an integer array nums.

A subarray is arithmetic if the difference between consecutive elements in the subarray is constant.

You can replace at most one element in nums with any integer. Then, you select an arithmetic subarray from nums.

Return an integer denoting the maximum length of the arithmetic subarray you can select.
*/

/**
Example 1:

Input: nums = [9,7,5,10,1]

Output: 5

Explanation:

Replace nums[3] = 10 with 3. The array becomes [9, 7, 5, 3, 1].
Select the subarray [9, 7, 5, 3, 1], which is arithmetic because consecutive elements have a common difference of -2.
Example 2:

Input: nums = [1,2,6,7]

Output: 3

Explanation:

Replace nums[0] = 1 with -2. The array becomes [-2, 2, 6, 7].
Select the subarray [-2, 2, 6, 7], which is arithmetic because consecutive elements have a common difference of 4.
 
*/

/**
Constraints:

4 <= nums.length <= 105
1 <= nums[i] <= 105
*/

// Brute force approach: Try every possible subarray of length >= 4 and check if it can become arithmetic with at most one change. (TLE)
// function longestArithmetic(nums: number[]): number {
//   const n = nums.length;
//   let maxLen = Math.min(n, 3);

//   // Check if the subarray nums[l..r] can become arithmetic with at most 1 change.
//   const canMakeArithmetic = (l: number, r: number): boolean => {
//     const len = r - l + 1;
//     if (len <= 3) return true;

//     // Helper to count mismatches for a given starting value and common difference.
//     const countMismatches = (startVal: number, diff: number): number => {
//       let mismatches = 0;
//       for (let k = l; k <= r; k++) {
//         const expected = startVal + (k - l) * diff;
//         if (nums[k] !== expected) {
//           mismatches++;
//           if (mismatches > 1) return mismatches;
//         }
//       }
//       return mismatches;
//     };

//     // Candidate 1: nums[l] and nums[l+1] are unchanged.
//     const diff1 = nums[l + 1] - nums[l];
//     if (countMismatches(nums[l], diff1) <= 1) return true;

//     // Candidate 2: nums[l] is changed, so nums[l+1] and nums[l+2] are unchanged.
//     const diff2 = nums[l + 2] - nums[l + 1];
//     if (countMismatches(nums[l + 1] - diff2, diff2) <= 1) return true;

//     // Candidate 3: nums[l+1] is changed, so nums[l] and nums[l+2] are unchanged.
//     const gap = nums[l + 2] - nums[l];
//     if (gap % 2 === 0) {
//       const diff3 = gap / 2;
//       if (countMismatches(nums[l], diff3) <= 1) return true;
//     }

//     return false;
//   };

//   // Try every possible subarray [l..r].
//   for (let l = 0; l < n; l++) {
//     for (let r = l + 3; r < n; r++) {
//       if (canMakeArithmetic(l, r)) {
//         maxLen = Math.max(maxLen, r - l + 1);
//       }
//     }
//   }

//   return maxLen;
// }

// Optimized approach: Use dynamic programming to precompute the longest arithmetic subarrays ending at each index and starting at each index. Then, check for possible replacements to merge left and right subarrays.
function longestArithmetic(nums: number[]): number {
  const n = nums.length;
  if (n <= 3) return n;

  const left: number[] = new Array(n).fill(1);
  const right: number[] = new Array(n).fill(1);

  // Precompute the longest arithmetic subarray ending at each index.
  left[1] = 2;
  let maxLen = 2;
  for (let i = 2; i < n; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      left[i] = left[i - 1] + 1;
    } else {
      left[i] = 2;
    }
    maxLen = Math.max(maxLen, left[i]);
  }

  // Precompute the longest arithmetic subarray starting at each index.
  right[n - 2] = 2;
  for (let i = n - 3; i >= 0; i--) {
    if (nums[i + 2] - nums[i + 1] === nums[i + 1] - nums[i]) {
      right[i] = right[i + 1] + 1;
    } else {
      right[i] = 2;
    }
  }

  // Case 1: Extend an existing arithmetic subarray by replacing one adjacent element.
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      maxLen = Math.max(maxLen, left[i - 1] + 1);
    }
    if (i < n - 1) {
      maxLen = Math.max(maxLen, right[i + 1] + 1);
    }
  }

  // Case 2: Replace an interior element nums[i] to merge left and right arithmetic subarrays.
  for (let i = 1; i < n - 1; i++) {
    const gap = nums[i + 1] - nums[i - 1];

    // The gap must be even so that the common difference d is an integer.
    if (gap % 2 !== 0) continue;

    const d = gap / 2;

    // Check if the left subarray ending at i - 1 shares the same difference d.
    let leftPart = 1;
    if (i - 1 >= 1 && nums[i - 1] - nums[i - 2] === d) {
      leftPart = left[i - 1];
    }

    // Check if the right subarray starting at i + 1 shares the same difference d.
    let rightPart = 1;
    if (i + 1 <= n - 2 && nums[i + 2] - nums[i + 1] === d) {
      rightPart = right[i + 1];
    }

    maxLen = Math.max(maxLen, leftPart + 1 + rightPart);
  }

  return maxLen;
}
// Example usage:
const nums1 = [9, 7, 5, 10, 1];
console.log(longestArithmetic(nums1)); // Output: 5

const nums2 = [1, 2, 6, 7];
console.log(longestArithmetic(nums2)); // Output: 3
