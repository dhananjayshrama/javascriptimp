// Week 3: Sliding Window
// Definition: Keep a continuous part (window) of the array or string.
// Grow it on the right. Shrink it from the left when it becomes invalid (longest)
// or while it is valid (shortest).
// Clues: substring, subarray, longest, shortest
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 121. Best Time to Buy and Sell Stock (Easy) * ----------
// Definition: Buy on one day, sell on a LATER day, get the biggest profit.
// Idea: left = buy day, right = sell day. If today is cheaper, move the buy day.
// Time: O(n), Space: O(1)
var maxProfit = function (prices) {
    let left = 0;       // buy day
    let best = 0;       // biggest profit found

    for (let right = 1; right < prices.length; right++) {
        if (prices[right] < prices[left]) {
            // Today is cheaper, so buy today instead
            left = right;
        } else {
            // Profit if we sell today
            best = Math.max(best, prices[right] - prices[left]);
        }
    }

    return best;
};


// ---------- 3. Longest Substring Without Repeating Characters (Medium) ----------
// Definition: Find the longest part of the string with no repeated letter.
// Idea: A Set holds the letters inside the window. If a letter repeats,
// shrink the window from the left until the repeat is gone.
// Time: O(n), Space: O(k)
var lengthOfLongestSubstring = function (s) {
    const window = new Set();   // letters inside the window
    let left = 0;
    let best = 0;

    for (let right = 0; right < s.length; right++) {
        // Window is invalid (repeat), so shrink from the left
        while (window.has(s[right])) {
            window.delete(s[left]);
            left++;
        }

        // Add the new letter on the right
        window.add(s[right]);

        // Window size = right - left + 1
        best = Math.max(best, right - left + 1);
    }

    return best;
};


// ---------- 209. Minimum Size Subarray Sum (Medium) ----------
// Definition: Find the shortest continuous part whose sum is >= target.
// Idea: Grow the window by adding numbers. While the sum is big enough,
// save the length and shrink from the left.
// Time: O(n), Space: O(1)
var minSubArrayLen = function (target, nums) {
    let left = 0;
    let sum = 0;
    let best = Infinity;

    for (let right = 0; right < nums.length; right++) {
        // Grow: add the new number
        sum += nums[right];

        // Window is valid, so try to make it shorter
        while (sum >= target) {
            best = Math.min(best, right - left + 1);
            sum -= nums[left];
            left++;
        }
    }

    // If best never changed, no answer exists
    return best === Infinity ? 0 : best;
};