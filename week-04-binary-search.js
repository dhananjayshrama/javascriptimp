// Week 4: Binary Search
// Definition: Look at the middle, then throw away half of the data each step.
// Clues: sorted, first/last, minimum feasible
// Tip: O(log n). You can also search over the ANSWER (875).
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 704. Binary Search (Easy) ----------
// Definition: Find the target in a sorted array. Return its index, or -1.
// Time: O(log n), Space: O(1)
var search = function (nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (nums[mid] === target) {
            return mid;             // found it
        } else if (nums[mid] < target) {
            left = mid + 1;         // target is on the right half
        } else {
            right = mid - 1;        // target is on the left half
        }
    }

    return -1;
};


// ---------- 34. First and Last Position in Sorted Array (Medium) ----------
// Definition: Find the first and last index of target in a sorted array.
// Idea: Run binary search two times. After finding the target, keep
// searching left (for first) or right (for last).
// Time: O(log n), Space: O(1)
var searchRange = function (nums, target) {
    // Helper: isFirst = true finds the first index, false finds the last
    const findBound = (isFirst) => {
        let left = 0;
        let right = nums.length - 1;
        let answer = -1;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);

            if (nums[mid] === target) {
                answer = mid;                       // save it
                if (isFirst) right = mid - 1;       // keep looking left
                else left = mid + 1;                // keep looking right
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return answer;
    };

    return [findBound(true), findBound(false)];
};


// ---------- 875. Koko Eating Bananas (Medium) ----------
// Definition: Find the smallest eating speed (bananas per hour) so Koko
// finishes all piles within h hours.
// Idea: Binary search on the ANSWER (the speed), from 1 to the biggest pile.
// Time: O(n log m), Space: O(1)
var minEatingSpeed = function (piles, h) {
    let left = 1;
    let right = Math.max(...piles);

    while (left < right) {
        const speed = Math.floor((left + right) / 2);

        // Hours needed at this speed
        let hours = 0;
        for (const pile of piles) {
            hours += Math.ceil(pile / speed);
        }

        if (hours <= h) {
            right = speed;          // speed works, try a smaller one
        } else {
            left = speed + 1;       // too slow, need a bigger speed
        }
    }

    return left;
};


// ---------- 153. Find Minimum in Rotated Sorted Array (Medium) * ----------
// Definition: A sorted array was rotated. Find the smallest number.
// Idea: If mid is bigger than the right end, the minimum is on the right.
// Otherwise the minimum is at mid or on the left.
// Time: O(log n), Space: O(1)
var findMin = function (nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (nums[mid] > nums[right]) {
            left = mid + 1;         // minimum is on the right
        } else {
            right = mid;            // minimum is mid or on the left
        }
    }

    return nums[left];
};