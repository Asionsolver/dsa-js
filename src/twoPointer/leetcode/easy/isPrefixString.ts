// 1961. Check If String Is a Prefix of Array

/**
Given a string s and an array of strings words, determine whether s is a prefix string of words.

A string s is a prefix string of words if s can be made by concatenating the first k strings in words for some positive k no larger than words.length.

Return true if s is a prefix string of words, or false otherwise.
*/

/**

Example 1:

Input: s = "iloveleetcode", words = ["i","love","leetcode","apples"]
Output: true
Explanation:
s can be made by concatenating "i", "love", and "leetcode" together.
Example 2:

Input: s = "iloveleetcode", words = ["apples","i","love","leetcode"]
Output: false
Explanation:
It is impossible to make s using a prefix of arr.
*/

/**
Constraints:

1 <= words.length <= 100
1 <= words[i].length <= 20
1 <= s.length <= 1000
words[i] and s consist of only lowercase English letters.
*/

// Brute Force Approach
function isPrefixString(s: string, words: string[]): boolean {
  for (let k = 0; k < words.length; k++) {
    // Concatenate the first (k + 1) words from scratch.
    let prefix = "";
    for (let i = 0; i <= k; i++) {
      prefix += words[i];
    }

    // Check if the built prefix matches the target string s.
    if (prefix === s) {
      return true;
    }
  }

  return false;
}

// Example usage:
const s1 = "iloveleetcode";
const words1 = ["i", "love", "leetcode", "apples"];
console.log(isPrefixString(s1, words1)); // Output: true

const s2 = "iloveleetcode";
const words2 = ["apples", "i", "love", "leetcode"];
console.log(isPrefixString(s2, words2)); // Output: false
