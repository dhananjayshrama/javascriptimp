// =====================================================
// Week 1: Hash Map / Set
// =====================================================
// Set = stores unique values            -> add(), has()
// Map = stores key -> value pairs       -> set(), get(), has()
// Both find a value in O(1) time on average.
// Clues in a question: "duplicate", "count", "seen before",
// "pair", "group".


/* ---------- 217. Contains Duplicate (Easy) ----------
   Question: Return true if any number appears twice.

   Slow way: compare every number with every other -> O(n^2)
   Fast way: remember numbers in a Set -> O(n)

   Dry run: nums = [4, 5, 4]
     num = 4 -> not in Set -> add    Set {4}
     num = 5 -> not in Set -> add    Set {4, 5}
     num = 4 -> in Set     -> return true

   Common mistake: adding BEFORE checking.
   Then every number looks like a duplicate.

   Time: O(n), Space: O(n)
*/
var containsDuplicate = function (nums) {
    const seen = new Set();          // numbers seen so far

    for (const num of nums) {        // one number at a time
        if (seen.has(num)) {         // seen already?
            return true;             // duplicate, stop here
        }
        seen.add(num);               // remember it
    }

    return false;                    // all were unique
};


/* ---------- 242. Valid Anagram (Easy) ----------
   Question: Can the letters of s be rearranged to make t?

   Idea: count letters in s, then use them up with t.

   Dry run: s = "cat", t = "act"
     after counting s -> c:1, a:1, t:1
     t: 'a' -> a:0
     t: 'c' -> c:0
     t: 't' -> t:0    -> return true

   Failing case: s = "rat", t = "car"
     'c' is not in the Map -> return false

   Common mistake: skipping the length check.
   s = "ab", t = "a" would wrongly return true.

   Time: O(n), Space: O(k), k = number of different letters
*/
var isAnagram = function (s, t) {
    if (s.length !== t.length) {     // sizes must match
        return false;
    }

    const count = new Map();         // letter -> count

    for (const ch of s) {
        count.set(ch, (count.get(ch) || 0) + 1);  // add 1
    }

    for (const ch of t) {
        if (!count.get(ch)) {        // missing or 0
            return false;
        }
        count.set(ch, count.get(ch) - 1);         // subtract 1
    }

    return true;
};


/* ---------- 1. Two Sum (Easy) ----------
   Question: Return positions of two numbers that sum to target.

   Idea: if current number is 2 and target is 9,
   we only need to know whether 7 came earlier.

   Dry run: nums = [3, 2, 4], target = 6
     i=0: need 3 -> not saved -> save 3 at 0
     i=1: need 4 -> not saved -> save 2 at 1
     i=2: need 2 -> saved at 1 -> return [1, 2]

   Common mistake: saving before checking.
   At i=0 the number 3 would pair with itself.

   Time: O(n), Space: O(n)
*/
var twoSum = function (nums, target) {
    const map = new Map();                 // number -> position

    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];     // partner number

        if (map.has(need)) {               // partner seen?
            return [map.get(need), i];     // both positions
        }

        map.set(nums[i], i);               // save current
    }

    return [];                             // no pair
};


/* ---------- 49. Group Anagrams (Medium) ----------
   Question: Group the words that are anagrams.

   Idea: anagrams become identical after sorting.

   Dry run: ["eat", "tan", "tea"]
     "eat" -> key "aet" -> { aet: [eat] }
     "tan" -> key "ant" -> { aet: [eat], ant: [tan] }
     "tea" -> key "aet" -> { aet: [eat, tea], ant: [tan] }
   Result: [["eat","tea"], ["tan"]]

   Common mistake: word.sort() does not work on a string.
   Split it into letters first.

   n = number of words, k = longest word length
   Time: O(n * k log k), Space: O(n * k)
*/
var groupAnagrams = function (strs) {
    const map = new Map();                 // key -> group

    for (const word of strs) {
        const key = word.split("").sort().join("");  // sorted word

        if (!map.has(key)) {               // new key
            map.set(key, []);              // empty group
        }

        map.get(key).push(word);           // add original word
    }

    return Array.from(map.values());       // only the groups
};