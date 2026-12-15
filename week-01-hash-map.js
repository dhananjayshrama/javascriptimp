// Week 1: Hash Map / Set
// Definition: Remember values you have already seen.
// Clues: duplicate, frequency, seen before
// Tip: O(n) time, O(n) space. Check the map before adding.
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 217. Contains Duplicate (Easy) ----------
// Definition: Return true if any value appears more than once.
// Time: O(n), Space: O(n)
var containsDuplicate = function (nums) {
    // A Set stores the numbers we have already seen
    const seen = new Set();

    // Visit each number one at a time
    for (const num of nums) {
        // If it is already in the Set, we found a duplicate
        if (seen.has(num)) {
            return true;
        }
        // Otherwise remember this number
        seen.add(num);
    }

    // The loop finished, so every number is unique
    return false;
};


// ---------- 242. Valid Anagram (Easy) ----------
// Definition: Return true if t uses exactly the same letters as s.
// Time: O(n), Space: O(n)
var isAnagram = function (s, t) {
    // Anagrams must have the same length
    if (s.length !== t.length) {
        return false;
    }

    // A Map stores: letter -> how many times it is still unused
    const count = new Map();

    // Count every letter in s
    for (const ch of s) {
        count.set(ch, (count.get(ch) || 0) + 1);
    }

    // Use up the counts with the letters of t
    for (const ch of t) {
        // Letter is missing or already used up, so not an anagram
        if (!count.get(ch)) {
            return false;
        }
        // Use one copy of this letter
        count.set(ch, count.get(ch) - 1);
    }

    // All letters matched
    return true;
};


// ---------- 1. Two Sum (Easy) ----------
// Definition: Return the indexes of the two numbers that add up to target.
// Time: O(n), Space: O(n)
var twoSum = function (nums, target) {
    // A Map stores: number -> its index
    const map = new Map();

    // Loop with an index, because the answer needs indexes
    for (let i = 0; i < nums.length; i++) {
        // The number we need to reach the target
        const need = target - nums[i];

        // Check the Map BEFORE adding, so we never use one element twice
        if (map.has(need)) {
            return [map.get(need), i];
        }

        // Remember the current number and its index
        map.set(nums[i], i);
    }

    // No pair found
    return [];
};


// ---------- 49. Group Anagrams (Medium) * ----------
// Definition: Put words made of the same letters into one group.
// Idea: Anagrams look the same when their letters are sorted,
// so the sorted word is the key of the group.
// Time: O(n * k log k), Space: O(n * k)
var groupAnagrams = function (strs) {
    // A Map stores: sorted letters -> list of matching words
    const map = new Map();

    // Visit each word one at a time
    for (const word of strs) {
        // Sort the letters, so anagrams get the same key ("eat" -> "aet")
        const key = word.split("").sort().join("");

        // Create an empty group for a new key
        if (!map.has(key)) {
            map.set(key, []);
        }

        // Add the original word to its group
        map.get(key).push(word);
    }

    // Return only the groups, as an array
    return Array.from(map.values());
};