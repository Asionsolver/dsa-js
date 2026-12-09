// 2301. Match Substring After Replacement

/**
You are given two strings s and sub. You are also given a 2D character array mappings where mappings[i] = [oldi, newi] indicates that you may perform the following operation any number of times:

Replace a character oldi of sub with newi.
Each character in sub cannot be replaced more than once.

Return true if it is possible to make sub a substring of s by replacing zero or more characters according to mappings. Otherwise, return false.

A substring is a contiguous non-empty sequence of characters within a string.


*/

/**
Example 1:

Input: s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
Output: true
Explanation: Replace the first 'e' in sub with '3' and 't' in sub with '7'.
Now sub = "l3e7" is a substring of s, so we return true.
Example 2:

Input: s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]
Output: false
Explanation: The string "f00l" is not a substring of s and no replacements can be made.
Note that we cannot replace '0' with 'o'.
Example 3:

Input: s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]
Output: true
Explanation: Replace the first and second 'e' in sub with '3' and 'd' in sub with 'b'.
Now sub = "l33tb" is a substring of s, so we return true.


*/

/**
Constraints:

1 <= sub.length <= s.length <= 5000
0 <= mappings.length <= 1000
mappings[i].length == 2
oldi != newi
s and sub consist of uppercase and lowercase English letters and digits.
oldi and newi are either uppercase or lowercase English letters or digits.
*/

// Brute force solution with O(n * m * k) time complexity, where n is the length of s, m is the length of sub, and k is the number of mappings.(TLE)
// function matchReplacement(
//   s: string,
//   sub: string,
//   mappings: string[][],
// ): boolean {
//   const n = s.length;
//   const m = sub.length;

//   // Try every possible starting index in s where sub can fit.
//   for (let start = 0; start <= n - m; start++) {
//     let isMatch = true;

//     // Compare each character of sub with the corresponding character in s.
//     for (let j = 0; j < m; j++) {
//       const subChar = sub[j];
//       const sChar = s[start + j];

//       // If both characters are identical, no replacement is needed.
//       if (subChar === sChar) {
//         continue;
//       }

//       // Linearly scan mappings to see if subChar can be replaced with sChar.
//       let canReplace = false;
//       for (let k = 0; k < mappings.length; k++) {
//         if (mappings[k][0] === subChar && mappings[k][1] === sChar) {
//           canReplace = true;
//           break;
//         }
//       }

//       // If replacement is not possible, stop checking this window.
//       if (!canReplace) {
//         isMatch = false;
//         break;
//       }
//     }

//     // Return true immediately if all characters in the current window matched.
//     if (isMatch) {
//       return true;
//     }
//   }

//   return false;
// }

// Optimized solution with O(n * m) time complexity using a lookup table for mappings.
function matchReplacement(
  s: string,
  sub: string,
  mappings: string[][],
): boolean {
  const n = s.length;
  const m = sub.length;

  // Create a 128x128 lookup table for ASCII characters to check replacement in O(1) time.
  const canReplace: boolean[][] = Array.from({ length: 128 }, () =>
    new Array<boolean>(128).fill(false),
  );

  // Precompute all valid one-way replacements from mappings.
  for (const [oldChar, newChar] of mappings) {
    canReplace[oldChar.charCodeAt(0)][newChar.charCodeAt(0)] = true;
  }

  // Slide a window of length m across s and check if sub can match each window.
  for (let start = 0; start <= n - m; start++) {
    let isMatch = true;

    for (let j = 0; j < m; j++) {
      const subCode = sub.charCodeAt(j);
      const sCode = s.charCodeAt(start + j);

      // A position matches if characters are identical or a direct mapping exists.
      if (subCode !== sCode && !canReplace[subCode][sCode]) {
        isMatch = false;
        break;
      }
    }

    // Return true immediately when a valid substring match is found.
    if (isMatch) {
      return true;
    }
  }

  return false;
}

// Example usage:
const s = "fool3e7bar";
const sub = "leet";
const mappings = [
  ["e", "3"],
  ["t", "7"],
  ["t", "8"],
];
console.log(matchReplacement(s, sub, mappings)); // Output: true

const s2 = "fooleetbar";
const sub2 = "f00l";
const mappings2 = [["o", "0"]];
console.log(matchReplacement(s2, sub2, mappings2)); // Output: false

const s3 = "Fool33tbaR";
const sub3 = "leetd";
const mappings3 = [
  ["e", "3"],
  ["t", "7"],
  ["t", "8"],
  ["d", "b"],
  ["p", "b"],
];
console.log(matchReplacement(s3, sub3, mappings3)); // Output: true
