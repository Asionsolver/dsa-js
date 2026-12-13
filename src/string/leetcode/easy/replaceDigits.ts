// 1844. Replace All Digits with Characters

/**
You are given a 0-indexed string s that has lowercase English letters in its even indices and digits in its odd indices.

You must perform an operation shift(c, x), where c is a character and x is a digit, that returns the xth character after c.

For example, shift('a', 5) = 'f' and shift('x', 0) = 'x'.
For every odd index i, you want to replace the digit s[i] with the result of the shift(s[i-1], s[i]) operation.

Return s after replacing all digits. It is guaranteed that shift(s[i-1], s[i]) will never exceed 'z'.

Note that shift(c, x) is not a preloaded function, but an operation to be implemented as part of the solution.
*/

/**
Example 1:

Input: s = "a1c1e1"
Output: "abcdef"
Explanation: The digits are replaced as follows:
- s[1] -> shift('a',1) = 'b'
- s[3] -> shift('c',1) = 'd'
- s[5] -> shift('e',1) = 'f'
Example 2:

Input: s = "a1b2c3d4e"
Output: "abbdcfdhe"
Explanation: The digits are replaced as follows:
- s[1] -> shift('a',1) = 'b'
- s[3] -> shift('b',2) = 'd'
- s[5] -> shift('c',3) = 'f'
- s[7] -> shift('d',4) = 'h'
 
*/

/**
Constraints:

1 <= s.length <= 100
s consists only of lowercase English letters and digits.
shift(s[i-1], s[i]) <= 'z' for all odd indices i.
*/

// Brute force approach
// function replaceDigits(s: string): string {
//   // Store the lowercase English alphabet to find shifted characters.
//   const alphabet = "abcdefghijklmnopqrstuvwxyz";
//   let result = s;

//   for (let i = 0; i < result.length; i++) {
//     // Check if the current index is odd.
//     if (i % 2 !== 0) {
//       const prevChar = result[i - 1];
//       const shiftAmount = Number(result[i]);

//       // Find the position of the previous character in the alphabet.
//       const prevIndex = alphabet.indexOf(prevChar);
//       const newChar = alphabet[prevIndex + shiftAmount];

//       // Rebuild the string by slicing before and after the current odd index.
//       result = result.slice(0, i) + newChar + result.slice(i + 1);
//     }
//   }

//   return result;
// }

// Optimized approach
function replaceDigits(s: string): string {
  // Convert the immutable string into a mutable character array for O(1) updates.
  const chars: string[] = s.split("");

  // Iterate only over odd indices starting from 1, incrementing by 2 each step.
  for (let i = 1; i < chars.length; i += 2) {
    // Get the ASCII code of the previous lowercase letter.
    const prevCharCode = chars[i - 1].charCodeAt(0);

    // Convert the digit character into its numeric value.
    const shiftAmount = chars[i].charCodeAt(0) - 48; // '0' has ASCII code 48

    // Calculate the new character using ASCII arithmetic and update in place.
    chars[i] = String.fromCharCode(prevCharCode + shiftAmount);
  }

  // Join the character array back into a single string.
  return chars.join("");
}

// Example usage:
console.log(replaceDigits("a1c1e1")); // Output: "abcdef"
console.log(replaceDigits("a1b2c3d4e")); // Output: "abbdcfdhe"
