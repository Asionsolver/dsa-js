// 2060. Check if an Original String Exists Given Two Encoded Strings

/**
An original string, consisting of lowercase English letters, can be encoded by the following steps:

Arbitrarily split it into a sequence of some number of non-empty substrings.
Arbitrarily choose some elements (possibly none) of the sequence, and replace each with its length (as a numeric string).
Concatenate the sequence as the encoded string.
For example, one way to encode an original string "abcdefghijklmnop" might be:

Split it as a sequence: ["ab", "cdefghijklmn", "o", "p"].
Choose the second and third elements to be replaced by their lengths, respectively. The sequence becomes ["ab", "12", "1", "p"].
Concatenate the elements of the sequence to get the encoded string: "ab121p".
Given two encoded strings s1 and s2, consisting of lowercase English letters and digits 1-9 (inclusive), return true if there exists an original string that could be encoded as both s1 and s2. Otherwise, return false.

Note: The test cases are generated such that the number of consecutive digits in s1 and s2 does not exceed 3.


*/

/**
Example 1:

Input: s1 = "internationalization", s2 = "i18n"
Output: true
Explanation: It is possible that "internationalization" was the original string.
- "internationalization" 
  -> Split:       ["internationalization"]
  -> Do not replace any element
  -> Concatenate:  "internationalization", which is s1.
- "internationalization"
  -> Split:       ["i", "nternationalizatio", "n"]
  -> Replace:     ["i", "18",                 "n"]
  -> Concatenate:  "i18n", which is s2
Example 2:

Input: s1 = "l123e", s2 = "44"
Output: true
Explanation: It is possible that "leetcode" was the original string.
- "leetcode" 
  -> Split:      ["l", "e", "et", "cod", "e"]
  -> Replace:    ["l", "1", "2",  "3",   "e"]
  -> Concatenate: "l123e", which is s1.
- "leetcode" 
  -> Split:      ["leet", "code"]
  -> Replace:    ["4",    "4"]
  -> Concatenate: "44", which is s2.
Example 3:

Input: s1 = "a5b", s2 = "c5b"
Output: false
Explanation: It is impossible.
- The original string encoded as s1 must start with the letter 'a'.
- The original string encoded as s2 must start with the letter 'c'.
 
*/

/**
Constraints:

1 <= s1.length, s2.length <= 40
s1 and s2 consist of digits 1-9 (inclusive), and lowercase English letters only.
The number of consecutive digits in s1 and s2 does not exceed 3.
*/

// Brute Force Approach(TLE)
// function possiblyEquals(s1: string, s2: string): boolean {
//   const n = s1.length;
//   const m = s2.length;

//   // Check whether a character code is a digit ('1'-'9').
//   const isDigit = (s: string, idx: number): boolean => {
//     const code = s.charCodeAt(idx);
//     return code >= 48 && code <= 57;
//   };

//   // Explore all possible alignments without storing strings or memoizing states.
//   function dfs(i: number, j: number, diff: number): boolean {
//     if (i === n && j === m) {
//       return diff === 0;
//     }

//     if (diff === 0) {
//       if (i === n || j === m) return false;

//       const s1IsDigit = isDigit(s1, i);
//       const s2IsDigit = isDigit(s2, j);

//       if (!s1IsDigit && !s2IsDigit) {
//         return s1[i] === s2[j] && dfs(i + 1, j + 1, 0);
//       }

//       if (s1IsDigit) {
//         let num = 0;
//         for (let k = i; k < n && isDigit(s1, k); k++) {
//           num = num * 10 + (s1.charCodeAt(k) - 48);
//           if (dfs(k + 1, j, diff + num)) return true;
//         }
//         return false;
//       }

//       let num = 0;
//       for (let k = j; k < m && isDigit(s2, k); k++) {
//         num = num * 10 + (s2.charCodeAt(k) - 48);
//         if (dfs(i, k + 1, diff - num)) return true;
//       }
//       return false;
//     }

//     if (diff > 0) {
//       if (j === m) return false;
//       if (!isDigit(s2, j)) return dfs(i, j + 1, diff - 1);

//       let num = 0;
//       for (let k = j; k < m && isDigit(s2, k); k++) {
//         num = num * 10 + (s2.charCodeAt(k) - 48);
//         if (dfs(i, k + 1, diff - num)) return true;
//       }
//       return false;
//     }

//     if (i === n) return false;
//     if (!isDigit(s1, i)) return dfs(i + 1, j, diff + 1);

//     let num = 0;
//     for (let k = i; k < n && isDigit(s1, k); k++) {
//       num = num * 10 + (s1.charCodeAt(k) - 48);
//       if (dfs(k + 1, j, diff + num)) return true;
//     }
//     return false;
//   }

//   return dfs(0, 0, 0);
// }

// Optimize Approach
function possiblyEquals(s1: string, s2: string): boolean {
  const n = s1.length;
  const m = s2.length;

  // Offset shifts diff from [-999, 999] into [1, 1999] for array indexing.
  const offset = 1000;
  const diffRange = 2000;

  // Track visited (i, j, diff) states that cannot lead to a valid match.
  const visited = new Uint8Array((n + 1) * (m + 1) * diffRange);

  // Check whether a character code corresponds to a digit ('1'-'9').
  const isDigit = (s: string, idx: number): boolean => {
    const code = s.charCodeAt(idx);
    return code >= 48 && code <= 57;
  };

  // Compute a flat 1D index for the (i, j, diff) state.
  const getStateIndex = (i: number, j: number, diff: number): number => {
    return (i * (m + 1) + j) * diffRange + (diff + offset);
  };

  function dfs(i: number, j: number, diff: number): boolean {
    // Base case: both strings are fully consumed.
    if (i === n && j === m) {
      return diff === 0;
    }

    const stateIdx = getStateIndex(i, j, diff);
    // Avoid recomputing a state that already failed.
    if (visited[stateIdx] === 1) {
      return false;
    }
    visited[stateIdx] = 1;

    if (diff === 0) {
      // If one string ends while diff is 0, no match is possible.
      if (i === n || j === m) {
        return false;
      }

      const s1IsDigit = isDigit(s1, i);
      const s2IsDigit = isDigit(s2, j);

      // When both are letters, they must match directly.
      if (!s1IsDigit && !s2IsDigit) {
        return s1[i] === s2[j] && dfs(i + 1, j + 1, 0);
      }

      // If s1 starts with digits, expand s1 first (handles both-digits case too).
      if (s1IsDigit) {
        let num = 0;
        for (let k = i; k < n && isDigit(s1, k); k++) {
          num = num * 10 + (s1.charCodeAt(k) - 48);
          if (dfs(k + 1, j, diff + num)) {
            return true;
          }
        }
        return false;
      }

      // Otherwise s2 starts with digits, so expand s2.
      if (s2IsDigit) {
        let num = 0;
        for (let k = j; k < m && isDigit(s2, k); k++) {
          num = num * 10 + (s2.charCodeAt(k) - 48);
          if (dfs(i, k + 1, diff - num)) {
            return true;
          }
        }
        return false;
      }
    }

    // If diff > 0, s1 is ahead with extra wildcards; advance s2 to catch up.
    if (diff > 0) {
      if (j === m) {
        return false;
      }

      // A letter in s2 consumes exactly 1 wildcard from s1.
      if (!isDigit(s2, j)) {
        return dfs(i, j + 1, diff - 1);
      }

      let num = 0;
      for (let k = j; k < m && isDigit(s2, k); k++) {
        num = num * 10 + (s2.charCodeAt(k) - 48);
        if (dfs(i, k + 1, diff - num)) {
          return true;
        }
      }
      return false;
    }

    // Otherwise diff < 0, so s2 is ahead; advance s1 to catch up.
    if (i === n) {
      return false;
    }

    // A letter in s1 consumes exactly 1 wildcard from s2.
    if (!isDigit(s1, i)) {
      return dfs(i + 1, j, diff + 1);
    }

    let num = 0;
    for (let k = i; k < n && isDigit(s1, k); k++) {
      num = num * 10 + (s1.charCodeAt(k) - 48);
      if (dfs(k + 1, j, diff + num)) {
        return true;
      }
    }
    return false;
  }

  return dfs(0, 0, 0);
}

// Example usage:
console.log(possiblyEquals("l123e", "44")); // true
console.log(possiblyEquals("a5b", "c5b")); // false
console.log(possiblyEquals("a1b2c3", "a1b2c3")); // true
