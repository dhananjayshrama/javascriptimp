// Week 2: Two Pointers
// Definition: Use two positions (left and right) and move them through the data.
// Clues: sorted, pair, both ends, palindrome
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 125. Valid Palindrome (Easy) ----------
// Definition: A palindrome reads the same forward and backward.
// Ignore symbols and spaces, and ignore upper/lower case.
// Time: O(n), Space: O(1)
var isPalindrome = function (s) {
    // One pointer at the start, one at the end
    let left = 0;
    let right = s.length - 1;

    // Small helper: true if the character is a letter or a number
    const isAlphaNum = (c) => /[a-z0-9]/i.test(c);

    // Keep going until the two pointers meet
    while (left < right) {
        // Skip symbols on the left side
        while (left < right && !isAlphaNum(s[left])) {
            left++;
        }

        // Skip symbols on the right side
        while (left < right && !isAlphaNum(s[right])) {
            right--;
        }

        // If the two letters are different, it is not a palindrome
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }

        // Move both pointers toward the middle
        left++;
        right--;
    }

    // Every pair matched
    return true;
};


// ---------- 167. Two Sum II (Medium) ----------
// Definition: The array is already sorted. Find two numbers that add up to target.
// Return their positions, counting from 1 (not 0).
// Time: O(n), Space: O(1)
var twoSum = function (numbers, target) {
    // One pointer at the smallest number, one at the biggest
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        // Add the two numbers we are pointing at
        const sum = numbers[left] + numbers[right];

        // Found the answer (+1 because LeetCode counts from 1)
        if (sum === target) {
            return [left + 1, right + 1];
        }

        if (sum < target) {
            // Sum is too small, so move left to a bigger number
            left++;
        } else {
            // Sum is too big, so move right to a smaller number
            right--;
        }
    }

    // No pair found
    return [];
};


// ---------- 15. 3Sum (Medium) ----------
// Definition: Find all groups of 3 numbers that add up to 0.
// The same group must not appear twice.
// Time: O(n^2), Space: O(1) extra
var threeSum = function (nums) {
    // Sorting lets us use two pointers and skip repeated numbers
    nums.sort((a, b) => a - b);

    // This will hold all the answer groups
    const result = [];

    // Fix one number (i), then find the other two with two pointers
    for (let i = 0; i < nums.length - 2; i++) {
        // If the fixed number is above 0, the sum can never be 0
        if (nums[i] > 0) {
            break;
        }

        // Skip the same fixed number to avoid duplicate groups
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        // Two pointers for the remaining part of the array
        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                // Found a group, save it
                result.push([nums[i], nums[left], nums[right]]);

                // Move both pointers inward
                left++;
                right--;

                // Skip repeated numbers on the left
                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }

                // Skip repeated numbers on the right
                while (left < right && nums[right] === nums[right + 1]) {
                    right--;
                }
            } else if (sum < 0) {
                // Sum is too small, so move left to a bigger number
                left++;
            } else {
                // Sum is too big, so move right to a smaller number
                right--;
            }
        }
    }

    // Return all groups found
    return result;
};


// ---------- 11. Container With Most Water (Medium) * ----------
// Definition: Each number is the height of a wall. Pick two walls so the
// container between them holds the most water.
// Water = distance between walls x height of the SHORTER wall.
// Time: O(n), Space: O(1)
var maxArea = function (height) {
    // Start with the widest container: first wall and last wall
    let left = 0;
    let right = height.length - 1;

    // The biggest water amount found so far
    let best = 0;

    while (left < right) {
        // Distance between the two walls
        const width = right - left;

        // Water can only reach the height of the shorter wall
        const shorter = Math.min(height[left], height[right]);

        // Water in this container
        const area = width * shorter;

        // Keep the biggest answer
        best = Math.max(best, area);

        // Move the shorter wall. Moving the taller one can never help.
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return best;
};