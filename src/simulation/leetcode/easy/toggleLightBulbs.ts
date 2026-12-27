// 3842. Toggle Light Bulbs

/**
You are given an array bulbs of integers between 1 and 100.

There are 100 light bulbs numbered from 1 to 100. All of them are switched off initially.

For each element bulbs[i] in the array bulbs:

If the bulbs[i]th light bulb is currently off, switch it on.
Otherwise, switch it off.
Return the list of integers denoting the light bulbs that are on in the end, sorted in ascending order. If no bulb is on, return an empty list.
*/

/**
Example 1:

Input: bulbs = [10,30,20,10]

Output: [20,30]

Explanation:

The bulbs[0] = 10th light bulb is currently off. We switch it on.
The bulbs[1] = 30th light bulb is currently off. We switch it on.
The bulbs[2] = 20th light bulb is currently off. We switch it on.
The bulbs[3] = 10th light bulb is currently on. We switch it off.
In the end, the 20th and the 30th light bulbs are on.
Example 2:

Input: bulbs = [100,100]

Output: []

Explanation:

The bulbs[0] = 100th light bulb is currently off. We switch it on.
The bulbs[1] = 100th light bulb is currently on. We switch it off.
In the end, no light bulb is on.
*/

/**
Constraints:

1 <= bulbs.length <= 100
1 <= bulbs[i] <= 100
*/

// Brute force solution with linear search and sorting
// function toggleLightBulbs(bulbs: number[]): number[] {
//   // Store the list of light bulbs that are currently on.
//   const onBulbs: number[] = [];

//   for (const bulb of bulbs) {
//     // Search linearly to check whether this bulb is already on.
//     const index = onBulbs.indexOf(bulb);

//     if (index !== -1) {
//       // If it is already on, remove it to switch it off.
//       onBulbs.splice(index, 1);
//     } else {
//       // If it is off, add it to switch it on.
//       onBulbs.push(bulb);
//     }
//   }

//   // Sort the remaining on bulbs in ascending order before returning.
//   onBulbs.sort((a, b) => a - b);

//   return onBulbs;
// }

// Optimized solution using a boolean array to track the state of each bulb
function toggleLightBulbs(bulbs: number[]): number[] {
    // Create a boolean array for bulb numbers 1 to 100, all initially off (false).
    const isOn: boolean[] = new Array(101).fill(false);

    // Toggle the state of each bulb mentioned in the input array.
    for (const bulb of bulbs) {
        isOn[bulb] = !isOn[bulb];
    }

    const result: number[] = [];

    // Traverse from 1 to 100 so the result is naturally sorted in ascending order.
    for (let bulbNumber = 1; bulbNumber <= 100; bulbNumber++) {
        // Collect only the bulbs that remain on at the end.
        if (isOn[bulbNumber]) {
            result.push(bulbNumber);
        }
    }

    return result;
}
// Example usage:
const bulbs1 = [10, 30, 20, 10];
console.log(toggleLightBulbs(bulbs1)); // Output: [20, 30]

const bulbs2 = [100, 100];
console.log(toggleLightBulbs(bulbs2)); // Output: []
