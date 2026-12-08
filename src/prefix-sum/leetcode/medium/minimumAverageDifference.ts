// 2256. Minimum Average Difference

/**
You are given a 0-indexed integer array nums of length n.

The average difference of the index i is the absolute difference between the average of the first i + 1 elements of nums and the average of the last n - i - 1 elements. Both averages should be rounded down to the nearest integer.

Return the index with the minimum average difference. If there are multiple such indices, return the smallest one.

Note:

The absolute difference of two numbers is the absolute value of their difference.
The average of n elements is the sum of the n elements divided (integer division) by n.
The average of 0 elements is considered to be 0.
*/

/**
Example 1:

Input: nums = [2,5,3,9,5,3]
Output: 3
Explanation:
- The average difference of index 0 is: |2 / 1 - (5 + 3 + 9 + 5 + 3) / 5| = |2 / 1 - 25 / 5| = |2 - 5| = 3.
- The average difference of index 1 is: |(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4| = |7 / 2 - 20 / 4| = |3 - 5| = 2.
- The average difference of index 2 is: |(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3| = |10 / 3 - 17 / 3| = |3 - 5| = 2.
- The average difference of index 3 is: |(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2| = |19 / 4 - 8 / 2| = |4 - 4| = 0.
- The average difference of index 4 is: |(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1| = |24 / 5 - 3 / 1| = |4 - 3| = 1.
- The average difference of index 5 is: |(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0| = |27 / 6 - 0| = |4 - 0| = 4.
The average difference of index 3 is the minimum average difference so return 3.
Example 2:

Input: nums = [0]
Output: 0
Explanation:
The only index is 0 so return 0.
The average difference of index 0 is: |0 / 1 - 0| = |0 - 0| = 0.
*/

/**

Constraints:

1 <= nums.length <= 105
0 <= nums[i] <= 105
*/

// Brute force solution with O(n^2) time complexity:TLE
// function minimumAverageDifference(nums: number[]): number {
//     const n = nums.length;
//     let minDiff = Infinity;
//     let resultIndex = 0;

//     // Check every index i as a split point.
//     for (let i = 0; i < n; i++) {
//         let leftSum = 0;
//         // Calculate the sum of the first i + 1 elements.
//         for (let j = 0; j <= i; j++) {
//             leftSum += nums[j];
//         }

//         let rightSum = 0;
//         // Calculate the sum of the remaining n - i - 1 elements.
//         for (let j = i + 1; j < n; j++) {
//             rightSum += nums[j];
//         }

//         // Round down the left average to the nearest integer.
//         const leftAvg = Math.floor(leftSum / (i + 1));

//         // Handle the case when there are no elements on the right side.
//         const rightCount = n - i - 1;
//         const rightAvg = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount);

//         // Update minimum difference only if strictly smaller to keep the smallest index.
//         const diff = Math.abs(leftAvg - rightAvg);
//         if (diff < minDiff) {
//             minDiff = diff;
//             resultIndex = i;
//         }
//     }

//     return resultIndex;
// };

// Optimized solution with O(n) time complexity and O(1) space complexity
function minimumAverageDifference(nums: number[]): number {
  const n = nums.length;

  // Precompute the total sum of all elements in the array.
  let totalSum = 0;
  for (const num of nums) {
    totalSum += num;
  }

  let leftSum = 0;
  let minDiff = Infinity;
  let resultIndex = 0;

  for (let i = 0; i < n; i++) {
    // Update the running sum for the left partition (0 to i).
    leftSum += nums[i];

    // Derive the right partition sum in O(1) using totalSum.
    const rightSum = totalSum - leftSum;

    // Calculate the floored average for the left side.
    const leftAvg = Math.floor(leftSum / (i + 1));

    // Calculate the floored average for the right side; 0 if no elements remain.
    const rightCount = n - i - 1;
    const rightAvg = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount);

    const diff = Math.abs(leftAvg - rightAvg);

    // Update result only on a strictly smaller difference to preserve the smallest index.
    if (diff < minDiff) {
      minDiff = diff;
      resultIndex = i;
    }
  }

  return resultIndex;
}

// Example usage:
const nums1 = [2, 5, 3, 9, 5, 3];
console.log(minimumAverageDifference(nums1)); // Output: 3

const nums2 = [0];
console.log(minimumAverageDifference(nums2)); // Output: 0
