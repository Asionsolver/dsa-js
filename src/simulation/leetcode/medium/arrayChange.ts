// 2295. Replace Elements in an Array

/**
You are given a 0-indexed array nums that consists of n distinct positive integers. Apply m operations to this array, where in the ith operation you replace the number operations[i][0] with operations[i][1].

It is guaranteed that in the ith operation:

operations[i][0] exists in nums.
operations[i][1] does not exist in nums.
Return the array obtained after applying all the operations.


*/

/**
Example 1:

Input: nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]
Output: [3,2,7,1]
Explanation: We perform the following operations on nums:
- Replace the number 1 with 3. nums becomes [3,2,4,6].
- Replace the number 4 with 7. nums becomes [3,2,7,6].
- Replace the number 6 with 1. nums becomes [3,2,7,1].
We return the final array [3,2,7,1].
Example 2:

Input: nums = [1,2], operations = [[1,3],[2,1],[3,2]]
Output: [2,1]
Explanation: We perform the following operations to nums:
- Replace the number 1 with 3. nums becomes [3,2].
- Replace the number 2 with 1. nums becomes [3,1].
- Replace the number 3 with 2. nums becomes [2,1].
We return the array [2,1].
*/

/**
Constraints:

n == nums.length
m == operations.length
1 <= n, m <= 105
All the values of nums are distinct.
operations[i].length == 2
1 <= nums[i], operations[i][0], operations[i][1] <= 106
operations[i][0] will exist in nums when applying the ith operation.
operations[i][1] will not exist in nums when applying the ith operation.
*/

// Brute Force Approach: O(n * m) time complexity, O(1) space complexity
// function arrayChange(nums: number[], operations: number[][]): number[] {
//   // Iterate through each operation one by one.
//   for (let i = 0; i < operations.length; i++) {
//     const oldValue = operations[i][0];
//     const newValue = operations[i][1];

//     // Scan the array to find the index of oldValue.
//     for (let j = 0; j < nums.length; j++) {
//       if (nums[j] === oldValue) {
//         // Replace oldValue with newValue at the found index.
//         nums[j] = newValue;

//         // Stop searching since all elements are distinct.
//         break;
//       }
//     }
//   }

//   return nums;
// }

// Optimized Approach: O(n + m) time complexity, O(n) space complexity
function arrayChange(nums: number[], operations: number[][]): number[] {
  // Store each number's current index in the array for O(1) lookup.
  const valueToIndex = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    valueToIndex.set(nums[i], i);
  }

  // Apply each replacement operation sequentially.
  for (const [oldValue, newValue] of operations) {
    // Retrieve the current index of the value to be replaced.
    const targetIndex = valueToIndex.get(oldValue)!;

    // Update the array directly at that index.
    nums[targetIndex] = newValue;

    // Remove the old value from the map to keep space O(n) and state accurate.
    valueToIndex.delete(oldValue);

    // Map the new value to the same index for future operations.
    valueToIndex.set(newValue, targetIndex);
  }

  return nums;
}
// Example usage:
const nums1 = [1, 2, 4, 6];
const operations1 = [
  [1, 3],
  [4, 7],
  [6, 1],
];
console.log(arrayChange(nums1, operations1)); // Output: [3, 2, 7, 1]

const nums2 = [1, 2];
const operations2 = [
  [1, 3],
  [2, 1],
  [3, 2],
];
console.log(arrayChange(nums2, operations2)); // Output: [2, 1]
