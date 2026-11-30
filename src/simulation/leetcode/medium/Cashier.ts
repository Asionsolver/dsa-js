// 1357. Apply Discount Every n Orders

/**
There is a supermarket that is frequented by many customers. The products sold at the supermarket are represented as two parallel integer arrays products and prices, where the ith product has an ID of products[i] and a price of prices[i].

When a customer is paying, their bill is represented as two parallel integer arrays product and amount, where the jth product they purchased has an ID of product[j], and amount[j] is how much of the product they bought. Their subtotal is calculated as the sum of each amount[j] * (price of the jth product).

The supermarket decided to have a sale. Every nth customer paying for their groceries will be given a percentage discount. The discount amount is given by discount, where they will be given discount percent off their subtotal. More formally, if their subtotal is bill, then they would actually pay bill * ((100 - discount) / 100).

Implement the Cashier class:

Cashier(int n, int discount, int[] products, int[] prices) Initializes the object with n, the discount, and the products and their prices.
double getBill(int[] product, int[] amount) Returns the final total of the bill with the discount applied (if any). Answers within 10-5 of the actual value will be accepted.
*/

/**
Example 1:

Input
["Cashier","getBill","getBill","getBill","getBill","getBill","getBill","getBill"]
[[3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]],[[1,2],[1,2]],[[3,7],[10,10]],[[1,2,3,4,5,6,7],[1,1,1,1,1,1,1]],[[4],[10]],[[7,3],[10,10]],[[7,5,3,1,6,4,2],[10,10,10,9,9,9,7]],[[2,3,5],[5,3,2]]]
Output
[null,500.0,4000.0,800.0,4000.0,4000.0,7350.0,2500.0]
Explanation
Cashier cashier = new Cashier(3,50,[1,2,3,4,5,6,7],[100,200,300,400,300,200,100]);
cashier.getBill([1,2],[1,2]);                        // return 500.0. 1st customer, no discount.
                                                     // bill = 1 * 100 + 2 * 200 = 500.
cashier.getBill([3,7],[10,10]);                      // return 4000.0. 2nd customer, no discount.
                                                     // bill = 10 * 300 + 10 * 100 = 4000.
cashier.getBill([1,2,3,4,5,6,7],[1,1,1,1,1,1,1]);    // return 800.0. 3rd customer, 50% discount.
                                                     // Original bill = 1600
                                                     // Actual bill = 1600 * ((100 - 50) / 100) = 800.
cashier.getBill([4],[10]);                           // return 4000.0. 4th customer, no discount.
cashier.getBill([7,3],[10,10]);                      // return 4000.0. 5th customer, no discount.
cashier.getBill([7,5,3,1,6,4,2],[10,10,10,9,9,9,7]); // return 7350.0. 6th customer, 50% discount.
                                                     // Original bill = 14700, but with
                                                     // Actual bill = 14700 * ((100 - 50) / 100) = 7350.
cashier.getBill([2,3,5],[5,3,2]);                    // return 2500.0.  7th customer, no discount.

*/

/**
Constraints:

1 <= n <= 104
0 <= discount <= 100
1 <= products.length <= 200
prices.length == products.length
1 <= products[i] <= 200
1 <= prices[i] <= 1000
The elements in products are unique.
1 <= product.length <= products.length
amount.length == product.length
product[j] exists in products.
1 <= amount[j] <= 1000
The elements of product are unique.
At most 1000 calls will be made to getBill.
Answers within 10-5 of the actual value will be accepted.
*/
// Brute force approach: O(m * n) time complexity, where m is the number of products in the bill and n is the number of products in the store. This is because for each product in the bill, we are searching through the list of products in the store to find its price.
// class Cashier {
//   private n: number;
//   private discount: number;
//   private products: number[];
//   private prices: number[];
//   private customerCount: number;

//   constructor(
//     n: number,
//     discount: number,
//     products: number[],
//     prices: number[],
//   ) {
//     // Store configuration and product arrays directly without preprocessing.
//     this.n = n;
//     this.discount = discount;
//     this.products = products;
//     this.prices = prices;
//     this.customerCount = 0;
//   }

//   getBill(product: number[], amount: number[]): number {
//     // Increment customer count for every new bill.
//     this.customerCount++;
//     let totalBill = 0;

//     // Iterate through each item purchased by the customer.
//     for (let j = 0; j < product.length; j++) {
//       const targetProductId = product[j];

//       // Linearly search the products array to find the matching price.
//       for (let i = 0; i < this.products.length; i++) {
//         if (this.products[i] === targetProductId) {
//           totalBill += this.prices[i] * amount[j];
//           break;
//         }
//       }
//     }

//     // Apply discount if this is every nth customer.
//     if (this.customerCount % this.n === 0) {
//       totalBill = totalBill * ((100 - this.discount) / 100);
//     }

//     return totalBill;
//   }
// }

// Optimized approach: O(m) time complexity, where m is the number of products in the bill. This is because we are using a Hash Map to store product prices for O(1) lookup, eliminating the need for linear search through the products array.
class Cashier {
  private n: number;
  private discount: number;
  private customerCount: number;
  private priceMap: Map<number, number>;

  constructor(
    n: number,
    discount: number,
    products: number[],
    prices: number[],
  ) {
    this.n = n;
    this.discount = discount;
    this.customerCount = 0;

    // Build a Hash Map mapping each product ID to its price for O(1) lookup.
    this.priceMap = new Map<number, number>();
    for (let i = 0; i < products.length; i++) {
      this.priceMap.set(products[i], prices[i]);
    }
  }

  getBill(product: number[], amount: number[]): number {
    // Track the current customer number.
    this.customerCount++;

    let subtotal = 0;

    // Calculate the subtotal using direct O(1) price lookups.
    for (let i = 0; i < product.length; i++) {
      const productPrice = this.priceMap.get(product[i])!;
      subtotal += productPrice * amount[i];
    }

    // Apply the percentage discount to every nth customer.
    if (this.customerCount % this.n === 0) {
      return subtotal * ((100 - this.discount) / 100);
    }

    return subtotal;
  }
}

// Example usage:
const cashier = new Cashier(
  3,
  50,
  [1, 2, 3, 4, 5, 6, 7],
  [100, 200, 300, 400, 300, 200, 100],
);
console.log(cashier.getBill([1, 2], [1, 2])); // return 500.0
console.log(cashier.getBill([3, 7], [10, 10])); // return 4000.0
console.log(cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1])); // return 800.0
console.log(cashier.getBill([4], [10])); // return 4000.0
console.log(cashier.getBill([7, 3], [10, 10])); // return 4000.0
console.log(cashier.getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7])); // return 7350.0
console.log(cashier.getBill([2, 3, 5], [5, 3, 2])); // return 2500.0
