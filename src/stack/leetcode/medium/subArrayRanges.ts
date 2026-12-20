// 2104. Sum of Subarray Ranges

/**
You are given an integer array nums. The range of a subarray of nums is the difference between the largest and smallest element in the subarray.

Return the sum of all subarray ranges of nums.

A subarray is a contiguous non-empty sequence of elements within an array.


*/

/**
Example 1:

Input: nums = [1,2,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0 
[2], range = 2 - 2 = 0
[3], range = 3 - 3 = 0
[1,2], range = 2 - 1 = 1
[2,3], range = 3 - 2 = 1
[1,2,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.
Example 2:

Input: nums = [1,3,3]
Output: 4
Explanation: The 6 subarrays of nums are the following:
[1], range = largest - smallest = 1 - 1 = 0
[3], range = 3 - 3 = 0
[3], range = 3 - 3 = 0
[1,3], range = 3 - 1 = 2
[3,3], range = 3 - 3 = 0
[1,3,3], range = 3 - 1 = 2
So the sum of all ranges is 0 + 0 + 0 + 2 + 0 + 2 = 4.
Example 3:

Input: nums = [4,-2,-3,4,1]
Output: 59
Explanation: The sum of all subarray ranges of nums is 59.

*/

/**
 * 
Constraints:

1 <= nums.length <= 1000
-109 <= nums[i] <= 109
 

Follow-up: Could you find a solution with O(n) time complexity?
 */

// Option 3: Brute Force Approach (O(n^2) time complexity)
// function subArrayRanges(nums: number[]): number {
//   const n = nums.length;
//   let sum = 0;

//   for (let i = 0; i < n; i++) {
//     let min = nums[i];
//     let max = nums[i];
//     for (let j = i + 1; j < n; j++) {
//       const cur = nums[j];
//       if (cur < min) min = cur;
//       else if (cur > max) max = cur;
//       sum += max - min;
//     }
//   }

//   return sum;
// }

// Option 1: Using Monotonic Stack to find Previous and Next Greater/Smaller Elements
// const subArrayRanges = function (nums: number[]): number {
//   const n = nums.length;
//   // Arrays to store boundaries
//   // Initialize "previous" to -1 (imaginary index before 0)
//   // Initialize "next" to n (imaginary index after last element)
//   const prevGreater = new Array(n).fill(-1);
//   const nextGreater = new Array(n).fill(n);
//   const prevSmaller = new Array(n).fill(-1);
//   const nextSmaller = new Array(n).fill(n);

//   const stack: number[] = [];

//   // 1. Find Previous Greater Element (Strictly Greater)
//   // Iterate left to right
//   for (let i = 0; i < n; i++) {
//     // While stack top is smaller or equal, it can't be the Previous Greater.
//     // We pop to find the nearest element to the left that is strictly greater.
//     while (stack.length > 0 && nums[stack[stack.length - 1]] <= nums[i]) {
//       stack.pop();
//     }
//     if (stack.length > 0) {
//       prevGreater[i] = stack[stack.length - 1];
//     }
//     stack.push(i);
//   }

//   // Clear stack for next pass
//   stack.length = 0;

//   // 2. Find Next Greater Element (Greater or Equal)
//   // Iterate right to left
//   for (let i = n - 1; i >= 0; i--) {
//     // While stack top is strictly smaller, it can't be the Next Greater.
//     while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[i]) {
//       stack.pop();
//     }
//     if (stack.length > 0) {
//       nextGreater[i] = stack[stack.length - 1];
//     }
//     stack.push(i);
//   }

//   stack.length = 0;

//   // 3. Find Previous Smaller Element (Strictly Smaller)
//   for (let i = 0; i < n; i++) {
//     while (stack.length > 0 && nums[stack[stack.length - 1]] >= nums[i]) {
//       stack.pop();
//     }
//     if (stack.length > 0) {
//       prevSmaller[i] = stack[stack.length - 1];
//     }
//     stack.push(i);
//   }

//   stack.length = 0;

//   // 4. Find Next Smaller Element (Smaller or Equal)
//   for (let i = n - 1; i >= 0; i--) {
//     while (stack.length > 0 && nums[stack[stack.length - 1]] > nums[i]) {
//       stack.pop();
//     }
//     if (stack.length > 0) {
//       nextSmaller[i] = stack[stack.length - 1];
//     }
//     stack.push(i);
//   }

//   let totalSum = 0;

//   // Calculate total contribution
//   for (let i = 0; i < n; i++) {
//     // Count of subarrays where nums[i] is the maximum
//     const maxCount = (i - prevGreater[i]) * (nextGreater[i] - i);

//     // Count of subarrays where nums[i] is the minimum
//     const minCount = (i - prevSmaller[i]) * (nextSmaller[i] - i);

//     // Add (Max Contribution) - (Min Contribution)
//     totalSum += nums[i] * (maxCount - minCount);
//   }

//   return totalSum;
// };

// Option 2: Using Monotonic Stack to find Previous and Next Greater/Smaller Elements (Optimized)
// function subArrayRanges(nums: number[]): number {
//   const n = nums.length;
//   const stack: number[] = [];
//   let top = -1;
//   let sum = 0;

//   // 1. Subarray Minimums er contribution minus korbo
//   for (let i = 0; i <= n; i++) {
//     const cur = i === n ? -Infinity : nums[i];
//     while (top !== -1 && nums[stack[top]] >= cur) {
//       const mid = stack[top--];
//       const left = top === -1 ? -1 : stack[top];
//       sum -= nums[mid] * (mid - left) * (i - mid);
//     }
//     if (i < n) stack[++top] = i;
//   }

//   // 2. Subarray Maximums er contribution plus korbo (ekoi stack reuse)
//   top = -1;
//   for (let i = 0; i <= n; i++) {
//     const cur = i === n ? Infinity : nums[i];
//     while (top !== -1 && nums[stack[top]] <= cur) {
//       const mid = stack[top--];
//       const left = top === -1 ? -1 : stack[top];
//       sum += nums[mid] * (mid - left) * (i - mid);
//     }
//     if (i < n) stack[++top] = i;
//   }

//   return sum;
// }

// Option 4: Using Monotonic Stack to find Previous and Next Greater/Smaller Elements (Optimized)
function subArrayRanges(nums: number[]): number {
  const n = nums.length;
  const stack: number[] = [];
  let top = -1;
  let sum = 0;

  // 1. Subarray Minimums minus
  for (let i = 0; i < n; i++) {
    const cur = nums[i];
    while (top !== -1 && nums[stack[top]] >= cur) {
      const mid = stack[top--];
      const left = top === -1 ? -1 : stack[top];
      sum -= nums[mid] * (mid - left) * (i - mid);
    }
    stack[++top] = i;
  }
  while (top !== -1) {
    const mid = stack[top--];
    const left = top === -1 ? -1 : stack[top];
    sum -= nums[mid] * (mid - left) * (n - mid);
  }

  // 2. Subarray Maximums plus (stack reuse; top already -1)
  for (let i = 0; i < n; i++) {
    const cur = nums[i];
    while (top !== -1 && nums[stack[top]] <= cur) {
      const mid = stack[top--];
      const left = top === -1 ? -1 : stack[top];
      sum += nums[mid] * (mid - left) * (i - mid);
    }
    stack[++top] = i;
  }
  while (top !== -1) {
    const mid = stack[top--];
    const left = top === -1 ? -1 : stack[top];
    sum += nums[mid] * (mid - left) * (n - mid);
  }

  return sum;
}
// Example usage:
const nums1 = [1, 2, 3];
console.log(subArrayRanges(nums1)); // Output: 4

const nums2 = [1, 3, 3];
console.log(subArrayRanges(nums2)); // Output: 4

const nums3 = [4, -2, -3, 4, 1];
console.log(subArrayRanges(nums3)); // Output: 59
