// 5 Classic Array Problems
// Run with: node array-problems.js

// ---------- 1. Two Sum (HashMap) ----------
// Definition: Find two numbers that add up to target. Return their indexes.
// Idea: For each number, the partner we need is (target - number).
// A Map remembers numbers we have already seen.
function twoSum(nums, target) {
    const map = new Map();                  // number -> its index

    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];      // the partner we are looking for

        if (map.has(need)) {                // did we already see the partner?
            return [map.get(need), i];      // yes, return both indexes
        }

        map.set(nums[i], i);                // no, remember this number
    }

    return [];                              // no pair found
}

// ---------- 2. Best Time to Buy and Sell Stock (One Pass) ----------
// Definition: Buy on one day, sell on a LATER day, get the biggest profit.
// Idea: Remember the cheapest price so far. Each day, check the profit
// if we sold today.
function maxProfit(prices) {
    let minPrice = Infinity;                // cheapest price seen so far
    let best = 0;                           // best profit so far

    for (const price of prices) {
        if (price < minPrice) {
            minPrice = price;               // cheaper day to buy
        } else {
            best = Math.max(best, price - minPrice);   // profit if we sell today
        }
    }

    return best;
}

// ---------- 3. Contains Duplicate (HashSet) ----------
// Definition: Return true if any number appears more than once.
// Idea: A Set keeps only unique values. If a number is already in it, it is a duplicate.
function containsDuplicate(nums) {
    const seen = new Set();                 // numbers already visited

    for (const num of nums) {
        if (seen.has(num)) {
            return true;                    // seen before, so duplicate
        }
        seen.add(num);                      // first time, remember it
    }

    return false;                           // no repeats found
}

// ---------- 4. Product of Array Except Self (Prefix / Suffix) ----------
// Definition: For each position, multiply all the OTHER numbers (no division).
// Idea: answer[i] = (product of everything left of i) x (product of everything right of i)
// Example: [1, 2, 3, 4] -> after pass 1: [1, 1, 2, 6] -> after pass 2: [24, 12, 8, 6]
function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n).fill(1);

    // Pass 1: left to right, store the product of numbers on the left
    let prefix = 1;
    for (let i = 0; i < n; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }

    // Pass 2: right to left, multiply by the product of numbers on the right
    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }

    return result;
}

// ---------- 5. Maximum Subarray (Kadane's Algorithm) ----------
// Definition: Find the continuous part of the array with the biggest sum.
// Idea: At each number, either continue the old subarray or start a new one here.
function maxSubArray(nums) {
    let currentSum = nums[0];               // best sum ending at this position
    let maxSum = nums[0];                   // best sum found overall

    for (let i = 1; i < nums.length; i++) {
        // Continue the old subarray OR start fresh from this number
        currentSum = Math.max(nums[i], currentSum + nums[i]);

        // Keep the best answer
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}

// ---------- Test them ----------
console.log(twoSum([2, 7, 11, 15], 9));                      // [0, 1]
console.log(maxProfit([7, 1, 5, 3, 6, 4]));                  // 5
console.log(containsDuplicate([1, 2, 3, 1]));                // true
console.log(productExceptSelf([1, 2, 3, 4]));                // [24, 12, 8, 6]
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));   // 6