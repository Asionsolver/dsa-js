// 3983. Subsequence After One Replacement

/**
You are given two strings s and t consisting of lowercase English letters.

You may choose at most one index in s and replace the character at that index with any lowercase English letter.

Return true if it is possible to make s a subsequence of t; otherwise, return false.
*/

/**
Example 1:

Input: s = "cat", t = "chat"

Output: true

Explanation:

Replace s[1] from 'a' to 'h'. The resulting string is "cht".
"cht" is a subsequence of "chat" because we can match 'c', 'h', and 't' in order.
Example 2:

Input: s = "plane", t = "apple"

Output: false

Explanation:

The characters 'p', 'l', and 'e' can be matched in t, but the remaining characters cannot be matched while preserving the required order.
Even after replacing any one character in s, it is impossible to make s a subsequence of t.

*/

/**
Constraints:

1 <= s.length, t.length <= 105
s and t consist only of lowercase English letters.
*/

// Brute force solution: Try replacing each index i with every lowercase English letter and check if the modified string is a subsequence of t.(TLE)
// function isSubsequence(sub: string, target: string): boolean {
//   let i = 0;
//   let j = 0;

//   // Use two pointers to check if sub is a subsequence of target.
//   while (i < sub.length && j < target.length) {
//     if (sub[i] === target[j]) {
//       i++;
//     }
//     j++;
//   }

//   return i === sub.length;
// }

// function canMakeSubsequence(s: string, t: string): boolean {
//   if (s.length > t.length) {
//     return false;
//   }

//   // Case 0: Check if s is already a subsequence without any replacement.
//   if (isSubsequence(s, t)) {
//     return true;
//   }

//   // Try replacing each index i with every lowercase English letter.
//   for (let i = 0; i < s.length; i++) {
//     for (let charCode = 97; charCode <= 122; charCode++) {
//       const ch = String.fromCharCode(charCode);
//       if (ch === s[i]) {
//         continue;
//       }

//       // Build the modified string after replacing s[i] with ch.
//       const modified = s.slice(0, i) + ch + s.slice(i + 1);

//       if (isSubsequence(modified, t)) {
//         return true;
//       }
//     }
//   }

//   return false;
// }

// Optimized solution: Use two pointers to track the longest prefix of s that can be matched in t with 0 and 1 replacements.
function canMakeSubsequence(s: string, t: string): boolean {
  // If s is longer than t, it can never be a subsequence even after replacement.
  if (s.length > t.length) {
    return false;
  }

  // matched0: longest prefix of s matched using 0 replacements.
  let matched0 = 0;

  // matched1: longest prefix of s matched using at most 1 replacement.
  let matched1 = 0;

  for (let j = 0; j < t.length; j++) {
    const ch = t[j];

    // Option 1: Extend the 1-replacement match if the next needed char equals ch.
    const extend1 = matched1 + (s[matched1] === ch ? 1 : 0);

    // Option 2: Branch from matched0 by using our 1 replacement at t[j].
    const replaceHere = matched0 + 1;

    // Keep the maximum progress possible with at most 1 replacement.
    matched1 = Math.max(extend1, replaceHere);

    // Return early as soon as the entire string s is matched.
    if (matched1 >= s.length) {
      return true;
    }

    // Update the 0-replacement match if ch matches s[matched0].
    if (s[matched0] === ch) {
      matched0++;
    }
  }

  return matched1 >= s.length;
}
// Example usage:
console.log(canMakeSubsequence("cat", "chat")); // Output: true
console.log(canMakeSubsequence("plane", "apple")); // Output: false
