// 3884. First Matching Character From Both Ends

/**
You are given a string s of length n consisting of lowercase English letters.

Return the smallest index i such that s[i] == s[n - i - 1].

If no such index exists, return -1.
*/

/**
Example 1:

Input: s = "abcacbd"

Output: 1

Explanation:

At index i = 1, s[1] and s[5] are both 'b'.

No smaller index satisfies the condition, so the answer is 1.

Example 2:

Input: s = "abc"

Output: 1

Explanation:

​​​​​​​At index i = 1, the two compared positions coincide, so both characters are 'b'.

No smaller index satisfies the condition, so the answer is 1.

Example 3:

Input: s = "abcdab"

Output: -1

Explanation:

​​​​​​​For every index i, the characters at positions i and n - i - 1 are different.

Therefore, no valid index exists, so the answer is -1.
*/

/**
Constraints:

1 <= n == s.length <= 100
s consists of lowercase English letters.
*/

// Brute Force Approach
// function firstMatchingIndex(s: string): number {
//     const n = s.length;

//     // Create a reversed copy of the string to align characters from both ends.
//     const reversed = s.split("").reverse().join("");

//     // Scan the entire string from left to right to find the smallest matching index.
//     for (let i = 0; i < n; i++) {
//         // Compare the character at index i in both the original and reversed strings.
//         if (s[i] === reversed[i]) {
//             return i;
//         }
//     }

//     // Return -1 if no matching character is found at any index.
//     return -1;
// };

// Optimized Two Pointer Approach
function firstMatchingIndex(s: string): number {
  // Initialize two pointers at both ends of the string.
  let left = 0;
  let right = s.length - 1;

  // Move inward until the pointers meet or cross each other.
  while (left <= right) {
    // If characters at both ends match, left is guaranteed to be the smallest index.
    if (s[left] === s[right]) {
      return left;
    }

    // Move both pointers toward the center for the next comparison.
    left++;
    right--;
  }

  // Return -1 if no symmetric pair of characters matched.
  return -1;
}

// Example usage:
const s1 = "abcacbd";
console.log(firstMatchingIndex(s1)); // Output: 1

const s2 = "abc";
console.log(firstMatchingIndex(s2)); // Output: 1

const s3 = "abcdab";
console.log(firstMatchingIndex(s3)); // Output: -1
