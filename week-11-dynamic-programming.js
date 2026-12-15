// Week 11: Dynamic Programming
// Definition: Solve a big problem by saving the answers of smaller problems.
// Steps: 1) state  2) formula  3) base case.
// Clues: count ways, min/max, take or skip
// Tip: Start with memoization (save answers), then move to a table.
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 70. Climbing Stairs (Easy) ----------
// Definition: You climb 1 or 2 steps at a time. Count the ways to reach step n.
// State  : ways(i) = ways to reach step i
// Formula: ways(i) = ways(i - 1) + ways(i - 2)
// Base   : ways(1) = 1, ways(2) = 2
// Time: O(n), Space: O(1)
var climbStairs = function (n) {
    if (n <= 2) return n;

    let prev2 = 1;      // ways to reach step 1
    let prev1 = 2;      // ways to reach step 2

    for (let i = 3; i <= n; i++) {
        const current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
};


// ---------- 198. House Robber (Medium) ----------
// Definition: Rob houses for the most money, but never two houses in a row.
// State  : best(i) = most money using houses up to i
// Formula: best(i) = max(skip house i, take house i) = max(best(i-1), best(i-2) + nums[i])
// Base   : best before the first house = 0
// Time: O(n), Space: O(1)
var rob = function (nums) {
    let skip = 0;       // best up to two houses ago
    let take = 0;       // best up to the previous house

    for (const money of nums) {
        const current = Math.max(take, skip + money);   // skip this house OR rob it
        skip = take;
        take = current;
    }

    return take;
};


// ---------- 322. Coin Change (Medium) ----------
// Definition: Find the fewest coins that make the amount. Return -1 if impossible.
// State  : dp[a] = fewest coins to make amount a
// Formula: dp[a] = min(dp[a - coin] + 1) for every coin
// Base   : dp[0] = 0
// Time: O(amount * coins), Space: O(amount)
var coinChange = function (coins, amount) {
    // Infinity means "not possible yet"
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;

    for (let a = 1; a <= amount; a++) {
        for (const coin of coins) {
            if (coin <= a) {
                dp[a] = Math.min(dp[a], dp[a - coin] + 1);
            }
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
};


// ---------- 300. Longest Increasing Subsequence (Medium) * ----------
// Definition: Find the length of the longest increasing sequence.
// Numbers do not need to be next to each other, but keep their order.
// State  : dp[i] = longest increasing sequence ending at index i
// Formula: dp[i] = max(dp[j] + 1) for every j before i with nums[j] < nums[i]
// Base   : every number alone is length 1
// Time: O(n^2), Space: O(n)
var lengthOfLIS = function (nums) {
    const dp = new Array(nums.length).fill(1);
    let best = 1;

    for (let i = 1; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        best = Math.max(best, dp[i]);
    }

    return best;
};