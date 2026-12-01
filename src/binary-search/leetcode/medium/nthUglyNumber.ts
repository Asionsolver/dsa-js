// 1201. Ugly Number III

/**
An ugly number is a positive integer that is divisible by a, b, or c.

Given four integers n, a, b, and c, return the nth ugly number.
*/

/**
Example 1:

Input: n = 3, a = 2, b = 3, c = 5
Output: 4
Explanation: The ugly numbers are 2, 3, 4, 5, 6, 8, 9, 10... The 3rd is 4.
Example 2:

Input: n = 4, a = 2, b = 3, c = 4
Output: 6
Explanation: The ugly numbers are 2, 3, 4, 6, 8, 9, 10, 12... The 4th is 6.
Example 3:

Input: n = 5, a = 2, b = 11, c = 13
Output: 10
Explanation: The ugly numbers are 2, 4, 6, 8, 10, 11, 12, 13... The 5th is 10.
 
*/

/**
Constraints:

1 <= n, a, b, c <= 109
1 <= a * b * c <= 1018
It is guaranteed that the result will be in range [1, 2 * 109].
*/

// Brute force approach: TLE
// function nthUglyNumber(n: number, a: number, b: number, c: number): number {
//   let count = 0;
//   let current = 0;

//   // Keep checking each positive integer until we find the nth ugly number.
//   while (count < n) {
//     current++;

//     // Check if the current number is divisible by a, b, or c.
//     if (current % a === 0 || current % b === 0 || current % c === 0) {
//       count++;
//     }
//   }

//   return current;
// }

// Optimized approach using Binary Search and Inclusion-Exclusion Principle
function nthUglyNumber(n: number, a: number, b: number, c: number): number {
  const bigA = BigInt(a);
  const bigB = BigInt(b);
  const bigC = BigInt(c);
  const bigN = BigInt(n);

  // Compute Greatest Common Divisor (GCD) using the Euclidean algorithm.
  const gcd = (x: bigint, y: bigint): bigint => {
    while (y !== BigInt(0)) {
      const remainder = x % y;
      x = y;
      y = remainder;
    }
    return x;
  };

  // Compute Least Common Multiple (LCM) using BigInt to avoid 64-bit precision loss.
  const lcm = (x: bigint, y: bigint): bigint => {
    return (x / gcd(x, y)) * y;
  };

  // Precompute pairwise and triple LCMs once before Binary Search.
  const ab = lcm(bigA, bigB);
  const bc = lcm(bigB, bigC);
  const ac = lcm(bigA, bigC);
  const abc = lcm(ab, bigC);

  // Count ugly numbers in range [1, x] using Inclusion-Exclusion Principle.
  const countUglyUpTo = (x: bigint): bigint => {
    return x / bigA + x / bigB + x / bigC - x / ab - x / bc - x / ac + x / abc;
  };

  let left = BigInt(Math.min(a, b, c));
  let right = BigInt(2_000_000_000);

  // Binary search for the smallest integer x where countUglyUpTo(x) >= n.
  while (left < right) {
    const mid = left + (right - left) / BigInt(2);

    if (countUglyUpTo(mid) >= bigN) {
      // mid has at least n ugly numbers, so keep mid as a candidate and search left.
      right = mid;
    } else {
      // mid has fewer than n ugly numbers, so the answer must be strictly greater than mid.
      left = mid + BigInt(1);
    }
  }

  return Number(left);
}

// Example usage:
const n = 3;
const a = 2;
const b = 3;
const c = 5;

console.log(nthUglyNumber(n, a, b, c)); // Output: 4

const n2 = 4;
const a2 = 2;
const b2 = 3;
const c2 = 4;

console.log(nthUglyNumber(n2, a2, b2, c2)); // Output: 6

const n3 = 5;
const a3 = 2;
const b3 = 11;
const c3 = 13;

console.log(nthUglyNumber(n3, a3, b3, c3)); // Output: 10
