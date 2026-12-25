// Week 2: TWO POINTERS
// Two pointers = two positions that move through the data
// Clues: sorted, pair, both ends, palindrome


// ========== 1. Valid Palindrome (125) - Easy ==========
// Does the text read the same from front and back?
// Time: O(n), Space: O(1)
var isPalindrome = function (s) {
    let left = 0;                 // starts at the beginning
    let right = s.length - 1;     // starts at the end

    // true if the character is a letter or number
    const isAlphaNum = (c) => /[a-z0-9]/i.test(c);

    while (left < right) {
        // skip spaces and symbols on both sides
        while (left < right && !isAlphaNum(s[left])) left++;
        while (left < right && !isAlphaNum(s[right])) right--;

        // compare, ignoring capital and small letters
        if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;

        left++;                   // move inward
        right--;
    }
    return true;                  // everything matched
};


// ========== 2. Two Sum II (167) - Medium ==========
// The list is sorted. Find two numbers that add up to target.
// Time: O(n), Space: O(1)
var twoSum = function (numbers, target) {
    let left = 0;                     // smallest number
    let right = numbers.length - 1;   // biggest number

    while (left < right) {
        const sum = numbers[left] + numbers[right];

        // found it (+1 because positions start from 1)
        if (sum === target) return [left + 1, right + 1];

        if (sum < target) left++;     // too small, go bigger
        else right--;                 // too big, go smaller
    }
    return [];                        // no pair found
};


// ========== 3. 3Sum (15) - Medium ==========
// Find all groups of 3 numbers that add up to 0, without repeats.
// Time: O(n^2), Extra space: O(1), not counting sorting and the answer
var threeSum = function (nums) {
    nums.sort((a, b) => a - b);       // sort small to big
    const result = [];                // stores the answers

    for (let i = 0; i < nums.length - 2; i++) {
        if (nums[i] > 0) break;       // positive numbers can't make 0
        if (i > 0 && nums[i] === nums[i - 1]) continue;  // skip repeat

        let left = i + 1;             // just after the fixed number
        let right = nums.length - 1;  // the end

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);  // save
                left++;
                right--;

                // skip repeated numbers
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;               // too small
            } else {
                right--;              // too big
            }
        }
    }
    return result;
};


// ========== 4. Container With Most Water (11) - Medium ==========
// Pick two walls that hold the most water.
// Water = distance between walls x shorter wall
// Time: O(n), Space: O(1)
var maxArea = function (height) {
    let left = 0;                     // first wall
    let right = height.length - 1;    // last wall
    let best = 0;                     // most water so far

    while (left < right) {
        const width = right - left;
        const shorter = Math.min(height[left], height[right]);

        best = Math.max(best, width * shorter);  // keep the bigger one

        // move the shorter wall
        if (height[left] < height[right]) left++;
        else right--;
    }
    return best;
};