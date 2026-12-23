// 2262. Total Appeal of A String

/**
The appeal of a string is the number of distinct characters found in the string.

For example, the appeal of "abbca" is 3 because it has 3 distinct characters: 'a', 'b', and 'c'.
Given a string s, return the total appeal of all of its substrings.

A substring is a contiguous sequence of characters within a string.


*/

/**
Example 1:

Input: s = "abbca"
Output: 28
Explanation: The following are the substrings of "abbca":
- Substrings of length 1: "a", "b", "b", "c", "a" have an appeal of 1, 1, 1, 1, and 1 respectively. The sum is 5.
- Substrings of length 2: "ab", "bb", "bc", "ca" have an appeal of 2, 1, 2, and 2 respectively. The sum is 7.
- Substrings of length 3: "abb", "bbc", "bca" have an appeal of 2, 2, and 3 respectively. The sum is 7.
- Substrings of length 4: "abbc", "bbca" have an appeal of 3 and 3 respectively. The sum is 6.
- Substrings of length 5: "abbca" has an appeal of 3. The sum is 3.
The total sum is 5 + 7 + 7 + 6 + 3 = 28.
Example 2:

Input: s = "code"
Output: 20
Explanation: The following are the substrings of "code":
- Substrings of length 1: "c", "o", "d", "e" have an appeal of 1, 1, 1, and 1 respectively. The sum is 4.
- Substrings of length 2: "co", "od", "de" have an appeal of 2, 2, and 2 respectively. The sum is 6.
- Substrings of length 3: "cod", "ode" have an appeal of 3 and 3 respectively. The sum is 6.
- Substrings of length 4: "code" has an appeal of 4. The sum is 4.
The total sum is 4 + 6 + 6 + 4 = 20.

*/

/**
Constraints:

1 <= s.length <= 105
s consists of lowercase English letters.
*/
// Brute Force Approach: O(n^3) time complexity, O(n) space complexity(TLE)
// function appealSum(s: string): number {
//   let totalAppeal = 0;

//   for (let i = 0; i < s.length; i++) {
//     // Track distinct characters for substrings starting at index i.
//     const seen = new Set<string>();

//     for (let j = i; j < s.length; j++) {
//       // Extend the current substring by adding s[j] and update the distinct count.
//       seen.add(s[j]);
//       totalAppeal += seen.size;
//     }
//   }

//   return totalAppeal;
// }

// Optimized Approach: O(n) time complexity, O(1) space complexity (Dynamic Programming)
function appealSum(s: string): number {
  // Store the last seen index of each lowercase letter ('a' to 'z').
  const lastPos = new Array<number>(26).fill(-1);

  // Track the total appeal of all substrings ending at the current index.
  let currentEndingSum = 0;
  let totalAppeal = 0;

  for (let i = 0; i < s.length; i++) {
    // Map 'a'-'z' to array index 0-25 using ASCII code of 'a' (97).
    const charIndex = s.charCodeAt(i) - 97;

    // Only substrings starting after the previous occurrence of s[i] gain +1 appeal.
    currentEndingSum += i - lastPos[charIndex];

    // Add the appeal sum of substrings ending at i to the final total.
    totalAppeal += currentEndingSum;

    // Update the last seen index of the current character.
    lastPos[charIndex] = i;
  }

  return totalAppeal;
}
// Example Usages
const s1 = "abbca";
console.log(appealSum(s1)); // Output: 28

const s2 = "code";
console.log(appealSum(s2)); // Output: 20
