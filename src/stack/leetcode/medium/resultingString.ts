// 3561. Resulting String After Adjacent Removals

/**
You are given a string s consisting of lowercase English letters.

You must repeatedly perform the following operation while the string s has at least two consecutive characters:

Remove the leftmost pair of adjacent characters in the string that are consecutive in the alphabet, in either order (e.g., 'a' and 'b', or 'b' and 'a').
Shift the remaining characters to the left to fill the gap.
Return the resulting string after no more operations can be performed.

Note: Consider the alphabet as circular, thus 'a' and 'z' are consecutive.
*/

/**
Example 1:

Input: s = "abc"

Output: "c"

Explanation:

Remove "ab" from the string, leaving "c" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "c".
Example 2:

Input: s = "adcb"

Output: ""

Explanation:

Remove "dc" from the string, leaving "ab" as the remaining string.
Remove "ab" from the string, leaving "" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "".
Example 3:

Input: s = "zadb"

Output: "db"

Explanation:

Remove "za" from the string, leaving "db" as the remaining string.
No further operations are possible. Thus, the resulting string after all possible removals is "db".
*/

/**
Constraints:

1 <= s.length <= 105
s consists only of lowercase English letters.
*/

// Brute force approach: Keep scanning the string from left to right and remove the leftmost adjacent pair of characters that are consecutive in the alphabet. Repeat this process until no more pairs can be removed.
// function isConsecutive(a: string, b: string): boolean {
//   const diff = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));

//   // Two lowercase letters are consecutive in a circular alphabet if their ASCII difference is 1 or 25 ('a' and 'z').
//   return diff === 1 || diff === 25;
// }

// function resultingString(s: string): string {
//   // Convert the string to a character array so we can remove pairs in-place.
//   const chars = s.split("");
//   let removed = true;

//   // Repeat scanning from the beginning as long as at least one pair is removed.
//   while (removed) {
//     removed = false;

//     for (let i = 0; i < chars.length - 1; i++) {
//       // Check the leftmost adjacent pair for consecutiveness.
//       if (isConsecutive(chars[i], chars[i + 1])) {
//         // Remove the matched pair and restart from the left in the next round.
//         chars.splice(i, 2);
//         removed = true;
//         break;
//       }
//     }
//   }

//   return chars.join("");
// }

// Optimized approach: Use a stack to keep track of surviving characters. For each character in the string, check if it forms a consecutive pair with the character at the top of the stack. If it does, pop the top character from the stack (removing both characters). Otherwise, push the current character onto the stack. This way, we can efficiently remove adjacent pairs without repeatedly scanning the entire string.
function isConsecutive(a: string, b: string): boolean {
  const diff = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));

  // Two lowercase letters are consecutive in a circular alphabet if their ASCII difference is 1 or 25 ('a' and 'z').
  return diff === 1 || diff === 25;
}

function resultingString(s: string): string {
  // Store surviving characters so we can check the latest remaining character in O(1) time.
  const stack: string[] = [];

  for (const ch of s) {
    // If the stack top and current character are consecutive, they form the leftmost valid pair.
    if (stack.length > 0 && isConsecutive(stack[stack.length - 1], ch)) {
      // Pop the top character to remove both characters without shifting the array.
      stack.pop();
    } else {
      // Otherwise, keep the current character in the stack for future checks.
      stack.push(ch);
    }
  }

  // Join all remaining characters in order to form the final string.
  return stack.join("");
}
// Example usage:
console.log(resultingString("abc")); // Output: "c"
console.log(resultingString("adcb")); // Output: ""
console.log(resultingString("zadb")); // Output: "db"
