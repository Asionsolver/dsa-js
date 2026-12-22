// 3545. Minimum Deletions for At Most K Distinct Characters

/**
You are given a string s consisting of lowercase English letters, and an integer k.

Your task is to delete some (possibly none) of the characters in the string so that the number of distinct characters in the resulting string is at most k.

Return the minimum number of deletions required to achieve this.
*/

/**
Example 1:

Input: s = "abc", k = 2

Output: 1

Explanation:

s has three distinct characters: 'a', 'b' and 'c', each with a frequency of 1.
Since we can have at most k = 2 distinct characters, remove all occurrences of any one character from the string.
For example, removing all occurrences of 'c' results in at most k distinct characters. Thus, the answer is 1.
Example 2:

Input: s = "aabb", k = 2

Output: 0

Explanation:

s has two distinct characters ('a' and 'b') with frequencies of 2 and 2, respectively.
Since we can have at most k = 2 distinct characters, no deletions are required. Thus, the answer is 0.
Example 3:

Input: s = "yyyzz", k = 1

Output: 2

Explanation:

s has two distinct characters ('y' and 'z') with frequencies of 3 and 2, respectively.
Since we can have at most k = 1 distinct character, remove all occurrences of any one character from the string.
Removing all 'z' results in at most k distinct characters. Thus, the answer is 2.
 
 */

/**
Constraints:

1 <= s.length <= 16
1 <= k <= 16
s consists only of lowercase English letters.
*/

// Backtracking approach to explore all subsets of distinct characters and calculate the minimum deletions required.(backtracking approach is feasible due to the small input size constraint of s.length <= 16)
function minDeletion(s: string, k: number): number {
  // Count the frequency of each distinct character in the string.
  const freqMap = new Map<string, number>();
  for (const ch of s) {
    freqMap.set(ch, (freqMap.get(ch) ?? 0) + 1);
  }

  const freqs = Array.from(freqMap.values());

  // If distinct characters are already at most k, no deletions are needed.
  if (freqs.length <= k) {
    return 0;
  }

  let minDeletions = s.length;

  // Explore all subsets of distinct characters using backtracking.
  function backtrack(
    index: number,
    keptCount: number,
    deletedSoFar: number,
  ): void {
    // Prune branches that already keep more than k distinct characters.
    if (keptCount > k) {
      return;
    }

    // When all distinct characters are decided, update the minimum deletions.
    if (index === freqs.length) {
      minDeletions = Math.min(minDeletions, deletedSoFar);
      return;
    }

    // Option 1: Keep all occurrences of the current character.
    backtrack(index + 1, keptCount + 1, deletedSoFar);

    // Option 2: Delete all occurrences of the current character.
    backtrack(index + 1, keptCount, deletedSoFar + freqs[index]);
  }

  backtrack(0, 0, 0);
  return minDeletions;
}

// Example usage:
console.log(minDeletion("abc", 2)); // Output: 1
console.log(minDeletion("aabb", 2)); // Output: 0
console.log(minDeletion("yyyzz", 1)); // Output: 2
