// Week 3: Prefix Sum + Kadane
// Definition: Keep a running total (prefix sum) or a running best (Kadane).
// Clues: range sum, subarray sum, maximum
// Tip: Sliding window fails with negative numbers, so use a prefix sum map.
// On LeetCode, copy and submit only ONE solution at a time.


// ---------- 303. Range Sum Query - Immutable (Easy) ----------
// Definition: Answer many "sum from index left to right" questions fast.
// Idea: prefix[i] = sum of the first i numbers.
// Sum from left to right = prefix[right + 1] - prefix[left].
// Time: O(n) to build, O(1) per query
var NumArray = function (nums) {
    // prefix[0] = 0, so the formula works even when left = 0
    this.prefix = [0];

    for (let i = 0; i < nums.length; i++) {
        this.prefix.push(this.prefix[i] + nums[i]);
    }
};

NumArray.prototype.sumRange = function (left, right) {
    return this.prefix[right + 1] - this.prefix[left];
};


// ---------- 560. Subarray Sum Equals K (Medium) ----------
// Definition: Count the continuous parts whose sum is exactly k.
// Idea: If (running sum - k) was seen before, then the part between
// that place and now adds up to k.
// Start the map with {0: 1} so a part starting at index 0 is counted.
// Time: O(n), Space: O(n)
var subarraySum = function (nums, k) {
    const map = new Map();      // running sum -> how many times seen
    map.set(0, 1);

    let sum = 0;
    let count = 0;

    for (const num of nums) {
        sum += num;

        // Did we see (sum - k) before?
        if (map.has(sum - k)) {
            count += map.get(sum - k);
        }

        // Remember this running sum
        map.set(sum, (map.get(sum) || 0) + 1);
    }

    return count;
};


// ---------- 53. Maximum Subarray (Medium) ----------
// Definition: Find the continuous part with the biggest sum (Kadane).
// Idea: At each number, continue the old part or start fresh here.
// Time: O(n), Space: O(1)
var maxSubArray = function (nums) {
    let current = nums[0];      // best sum ending at this position
    let best = nums[0];         // best sum overall

    for (let i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);
        best = Math.max(best, current);
    }

    return best;
};