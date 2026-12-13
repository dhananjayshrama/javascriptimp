// ===============================================
// JAVASCRIPT NOTES (simple language)
// Topics: Scope, Hoisting, this, call/apply/bind,
//         Promises, map/reduce, Debounce/Throttle,
//         5 Array problems
// Run with:  node new.js
// ===============================================


// ===============================================
// 1. SCOPE (where a variable can be used)
// ===============================================
// A function first looks for a variable inside itself.
// If not found, it looks in its parent function.
// If still not found, it looks in global.
// This is called the "scope chain".

function a() {
  c();                       // we can call c before it is written (hoisting)

  function c() {
    console.log(b);          // b is not in c, not in a, so JS finds it in global
  }
}

var b = 10;
a();                         // 10


// ===============================================
// 2. HOISTING
// ===============================================
//  var            -> value is undefined at the start
//  function       -> the full function is saved, so you can call it early
//  arrow function -> it is a variable, so it is undefined at the start
//  let / const    -> cannot be used before the line (gives error)

// Normal function: works before it is written
getOm();                     // hoisting works
function getOm() {
  console.log("hoisting works");
}

// var: no error, but value is undefined
console.log(x);              // undefined
var x = 10;
console.log(x);              // 10

// Arrow function: gives error if called early
try {
  getName();                 // Error: getName is not a function
} catch (err) {
  console.log("Error:", err.message);
}

var getName = () => {
  console.log("danny");
};
getName();                   // danny (works now)

// let: cannot be used before the line
try {
  console.log(y);            // Error
} catch (err) {
  console.log("Error:", err.message);
}
let y = 5;


// ===============================================
// 3. this KEYWORD
// ===============================================
// "this" means "who is calling me?"

// (a) this in global space
//     Browser -> window
//     Node    -> {} (empty object)
console.log(this);

// (b) this inside a normal function
//     Non-strict mode -> global object (window)
//     Strict mode     -> undefined
function showThis() {
  console.log(this === globalThis);   // true
}
showThis();

function showThisStrict() {
  "use strict";
  console.log(this);                  // undefined
}
showThisStrict();

// (c) this inside an object method
//     "this" is the object itself
const obj = {
  a: 10,
  x: function () {
    console.log(this);                // { a: 10, x: [Function: x] }
    console.log(this.a);              // 10
  },
};
obj.x();

// (d) arrow function
//     It has no own "this". It uses "this" of the outside.
const obj2 = {
  name: "danny",
  show: function () {
    const arrow = () => console.log(this.name);   // danny
    arrow();
  },
};
obj2.show();


// ===============================================
// 4. call, apply, bind
// ===============================================
//  call  -> runs now, arguments one by one
//  apply -> runs now, arguments inside an array
//  bind  -> does not run now, gives a new function to run later

const student = {
  name: "danny",
  printName: function () {
    console.log(this.name);
  },
};
student.printName();                  // danny

const student1 = {
  name: "dhananjay",
};

// student1 has no printName, so we use the one from student
student.printName.call(student1);     // dhananjay

// call, apply, bind with arguments
function introduce(city, country) {
  console.log(this.name + " lives in " + city + ", " + country);
}

introduce.call(student, "Solapur", "India");      // arguments one by one
introduce.apply(student1, ["Pune", "India"]);     // arguments in array

const later = introduce.bind(student, "Mumbai", "India");
later();                                          // run when you want


// ===============================================
// 5. FUNCTION BORROWING
// ===============================================
// One object uses the function of another object with call.

const person1 = {
  firstName: "danny",
  lastName: "sharma",
  printFullName: function () {
    console.log(this.firstName + " " + this.lastName);
  },
};

const person2 = {
  firstName: "dhananjay",
  lastName: "sharma",
};

person1.printFullName();               // danny sharma
person1.printFullName.call(person2);   // dhananjay sharma


// ===============================================
// QUICK SUMMARY (scope, hoisting, this)
// ===============================================
// Scope chain : local -> parent -> global
// Hoisting    : var = undefined, function = full, let/const = error
// this        : global -> window | function -> window (strict: undefined)
//               method -> the object | arrow -> outside this
// call/apply  : run now, choose "this"
// bind        : save for later, choose "this"


// ===============================================
// PROMISE SUMMARY
// ===============================================

// Small helper: waits for some milliseconds, then gives a value
function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// A promise is a "result that will come later".
// States: pending -> fulfilled (resolve) or rejected (reject)
// Once fulfilled or rejected, it can never change again.

// ---------- 2. CREATING A PROMISE ----------
function orderFood(isOpen) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isOpen) {
        resolve("Pizza is ready");           // success
      } else {
        reject(new Error("Shop is closed")); // failure
      }
    }, 100);
  });
}

// ---------- 3. then, catch, finally ----------
//  .then(fn)    -> runs when promise is successful
//  .catch(fn)   -> runs when promise fails
//  .finally(fn) -> runs always (success or fail)
function demoThenCatch() {
  return orderFood(true)
    .then((result) => console.log("then:", result))        // Pizza is ready
    .finally(() => console.log("finally: always runs"))
    .then(() => orderFood(false))
    .catch((err) => console.log("catch:", err.message));   // Shop is closed
}

// ---------- 4. PROMISE CHAINING ----------
// Whatever you RETURN from .then goes to the next .then.
// If you return a promise, the chain waits for it.
function demoChaining() {
  return wait(100, 5)
    .then((n) => {
      console.log("step 1 got:", n);   // 5
      return n * 2;                    // normal value
    })
    .then((n) => {
      console.log("step 2 got:", n);   // 10
      return wait(100, n + 1);         // returns a promise, so it waits
    })
    .then((n) => {
      console.log("step 3 got:", n);   // 11
    });
}

// ---------- 5. ERROR HANDLING IN A CHAIN ----------
// If any step fails, JS skips the next .then steps
// and jumps directly to the nearest .catch
function demoErrorChain() {
  return Promise.resolve("start")
    .then((v) => {
      console.log("A:", v);            // start
      throw new Error("Something broke");
    })
    .then(() => console.log("B: this is skipped"))
    .catch((err) => {
      console.log("caught:", err.message);   // Something broke
      return "recovered";                    // chain continues after catch
    })
    .then((v) => console.log("C:", v));      // recovered
}

// ---------- 6. ASYNC / AWAIT ----------
//  async  -> function always returns a promise
//  await  -> waits for the promise, then gives the result
//  Use try/catch to handle errors
async function demoAsyncAwait() {
  try {
    const food = await orderFood(true);
    console.log("await got:", food);        // Pizza is ready

    const food2 = await orderFood(false);   // this fails
    console.log("never printed", food2);
  } catch (err) {
    console.log("try/catch got:", err.message);   // Shop is closed
  } finally {
    console.log("async finally");
  }
}

// ---------- 7. PROMISE.ALL, ALLSETTLED, RACE, ANY ----------
//  Promise.all        -> waits for ALL to succeed. If one fails, all fail.
//  Promise.allSettled -> waits for ALL, never fails, gives each status.
//  Promise.race       -> first one to finish (success OR fail) wins.
//  Promise.any        -> first one to SUCCEED wins.
async function demoCombinators() {
  const p1 = wait(300, "slow");
  const p2 = wait(100, "fast");
  const p3 = wait(200, "medium");

  // all: runs together, so total time is about 300ms (not 600ms)
  const all = await Promise.all([p1, p2, p3]);
  console.log("all:", all);                   // [ 'slow', 'fast', 'medium' ]

  // allSettled: shows result of every promise
  const failing = Promise.reject(new Error("bad"));
  const settled = await Promise.allSettled([wait(50, "ok"), failing]);
  console.log("allSettled:", settled.map((r) => r.status));  // [ 'fulfilled', 'rejected' ]

  // race: fastest wins
  const raceWinner = await Promise.race([wait(300, "slow"), wait(100, "fast")]);
  console.log("race:", raceWinner);           // fast

  // any: first success wins (ignores failures)
  const anyWinner = await Promise.any([
    Promise.reject(new Error("fail 1")),
    wait(100, "success"),
  ]);
  console.log("any:", anyWinner);             // success

  // all fails if even one fails
  try {
    await Promise.all([wait(50, "ok"), Promise.reject(new Error("one failed"))]);
  } catch (err) {
    console.log("all failed:", err.message);  // one failed
  }
}

// ---------- 8. ORDER OF EXECUTION (event loop) ----------
// 1st -> normal code (synchronous)
// 2nd -> promise callbacks (microtask queue)
// 3rd -> setTimeout callbacks (macrotask queue)
function demoOrder() {
  return new Promise((done) => {
    console.log("1. start");                                    // 1st
    setTimeout(() => {
      console.log("4. setTimeout");                             // last
      done();
    }, 0);
    Promise.resolve().then(() => console.log("3. promise"));    // before setTimeout
    console.log("2. end");                                      // 2nd
  });
}

// Promise summary:
// then / catch   : handle success / handle error
// finally        : runs always
// Chaining       : return value goes to next .then
// async / await  : cleaner way, use try/catch for errors
// Promise.all    : all must succeed
// allSettled     : wait for all, get every status
// race           : first to finish wins
// any            : first success wins
// Order          : normal code -> promises -> setTimeout


// ===============================================
// ARRAY MAP and REDUCE
// ===============================================
// NOTE: names were changed (a -> numbers, b -> doubled)
// because "a" and "b" are already used above.
function demoMapReduce() {
  const numbers = [1, 2, 3, 4, 5];
  console.log(numbers);                              // [ 1, 2, 3, 4, 5 ]

  const doubled = numbers.map((item) => item * 2);
  console.log(doubled);                              // [ 2, 4, 6, 8, 10 ]

  const users = [
    { firstname: "danny", lastname: "sharma", age: 21 },
    { firstname: "mallika", lastname: "kamble", age: 20 },
    { firstname: "subod", lastname: "bhandari", age: 15 },
    { firstname: "yesh", lastname: "chavan", age: 20 },
  ];

  // Count how many users have each age
  const output = users.reduce(function (acc, curr) {
    if (acc[curr.age]) {
      acc[curr.age] = ++acc[curr.age];
    } else {
      acc[curr.age] = 1;
    }
    return acc;
  }, {});

  console.log(output);                               // { '15': 1, '20': 2, '21': 1 }
}


// =====================================================
// DEBOUNCE
// Runs the function only AFTER events stop for `delay` ms.
// Every new call resets the timer.
// =====================================================
function debounce(fn, delay) {
  let timer; // stores the timer id between calls

  return function (...args) {
    clearTimeout(timer); // cancel the previous timer (reset)

    timer = setTimeout(() => {
      fn(...args); // run only if no new call came within `delay` ms
    }, delay);
  };
}

// =====================================================
// THROTTLE
// Runs the function at most ONCE every `limit` ms.
// Calls during the cooldown are ignored.
// =====================================================
function throttle(fn, limit) {
  let waiting = false; // true = in cooldown, ignore calls

  return function (...args) {
    if (waiting) return; // still cooling down, skip this call

    fn(...args);         // run immediately
    waiting = true;      // start cooldown

    setTimeout(() => {
      waiting = false;   // cooldown over, allow next call
    }, limit);
  };
}

// DEMO (wrapped in a function so it runs in order)
function demoDebounceThrottle() {
  return new Promise((done) => {
    const search = (text) => console.log("DEBOUNCE ran with:", text);
    const onScroll = (n) => console.log("THROTTLE ran with:", n);

    const debouncedSearch = debounce(search, 500);
    const throttledScroll = throttle(onScroll, 200);

    // Debounce test: 5 quick calls (every 100ms)
    // Expected: runs only ONCE, 500ms after the last call, with "hello"
    const words = ["h", "he", "hel", "hell", "hello"];
    words.forEach((w, i) => {
      setTimeout(() => debouncedSearch(w), i * 100);
    });

    // Throttle test: a call every 50ms for 1 second
    // Expected: runs about 5 times (once per 200ms), not 20
    let count = 0;
    const interval = setInterval(() => {
      count++;
      throttledScroll(count);
      if (count === 20) {
        clearInterval(interval);
        setTimeout(done, 600); // wait so the debounce output also prints
      }
    }, 50);
  });
}


// ============================================================
//  5 CLASSIC ARRAY PROBLEMS
//  1. Two Sum                      -> HashMap
//  2. Best Time to Buy/Sell Stock  -> Greedy / One Pass
//  3. Contains Duplicate           -> HashSet
//  4. Product of Array Except Self -> Prefix / Suffix
//  5. Maximum Subarray             -> Kadane's Algorithm
// ============================================================

/* ------------------------------------------------------------
   1. TWO SUM  (HashMap)
   IDEA : For every number, the "partner" we need is
          (target - number). We remember numbers we have
          already seen in a Map, so finding a partner is fast.
   EXAMPLE : nums = [2, 7, 11, 15], target = 9
             i=0 -> num=2, need=7, map is empty -> store {2:0}
             i=1 -> num=7, need=2, map HAS 2 (index 0) -> [0, 1]
------------------------------------------------------------ */
function twoSum(nums, target) {
  const map = new Map();                 // number -> its index

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];       // the partner we are looking for

    if (map.has(need)) {                 // did we already see the partner?
      return [map.get(need), i];         // yes -> return both indexes
    }

    map.set(nums[i], i);                 // no -> remember current number
  }

  return [];                             // no pair found
}

/* ------------------------------------------------------------
   2. BEST TIME TO BUY AND SELL STOCK  (Greedy / One Pass)
   IDEA : Remember the cheapest price so far. On each day check
          the profit if we sold today. Keep the biggest profit.
   EXAMPLE : prices = [7, 1, 5, 3, 6, 4] -> answer 5 (buy 1, sell 6)
------------------------------------------------------------ */
function maxProfit(prices) {
  let minPrice = Infinity;               // cheapest price seen so far
  let bestProfit = 0;                    // best profit so far

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;                  // cheaper day to BUY
    } else {
      const profit = price - minPrice;   // profit if we SELL today
      bestProfit = Math.max(bestProfit, profit);
    }
  }

  return bestProfit;
}

/* ------------------------------------------------------------
   3. CONTAINS DUPLICATE  (HashSet)
   IDEA : A Set stores only unique values. If the current number
          is already in the Set, it is a duplicate.
   EXAMPLE : [1, 2, 3, 1] -> true
------------------------------------------------------------ */
function containsDuplicate(nums) {
  const seen = new Set();                // numbers already visited

  for (const num of nums) {
    if (seen.has(num)) {
      return true;                       // seen before -> duplicate
    }
    seen.add(num);                       // first time -> remember it
  }

  return false;                          // no repeats found
}

/* ------------------------------------------------------------
   4. PRODUCT OF ARRAY EXCEPT SELF  (Prefix / Suffix)
   IDEA : answer[i] = (product LEFT of i) x (product RIGHT of i)
          Pass 1 (left to right) fills left products.
          Pass 2 (right to left) multiplies in right products.
   EXAMPLE : [1, 2, 3, 4]
             after pass 1 -> [1, 1, 2, 6]
             after pass 2 -> [24, 12, 8, 6]
------------------------------------------------------------ */
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  // Pass 1: left -> right (prefix products)
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;                  // product of everything to the left
    prefix *= nums[i];                   // include nums[i] for next index
  }

  // Pass 2: right -> left (suffix products)
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;                 // multiply by product on the right
    suffix *= nums[i];                   // include nums[i] for next index
  }

  return result;
}

/* ------------------------------------------------------------
   5. MAXIMUM SUBARRAY  (Kadane's Algorithm)
   IDEA : At each element either extend the previous subarray
          or start a new one here. Keep the best sum seen.
   EXAMPLE : [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6 ([4, -1, 2, 1])
------------------------------------------------------------ */
function maxSubArray(nums) {
  let currentSum = nums[0];              // best sum ending at current position
  let maxSum = nums[0];                  // best sum found overall

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);  // extend or restart
    maxSum = Math.max(maxSum, currentSum);                 // keep the best
  }

  return maxSum;
}

function demoArrayProblems() {
  console.log("1. Two Sum:", twoSum([2, 7, 11, 15], 9));                    // [0, 1]
  console.log("2. Max Profit:", maxProfit([7, 1, 5, 3, 6, 4]));             // 5
  console.log("3. Contains Duplicate:", containsDuplicate([1, 2, 3, 1]));   // true
  console.log("3. Contains Duplicate:", containsDuplicate([1, 2, 3, 4]));   // false
  console.log("4. Product Except Self:", productExceptSelf([1, 2, 3, 4]));  // [24, 12, 8, 6]
  console.log("5. Max Subarray:", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
}


// ===============================================
// RUN ALL DEMOS ONE BY ONE
// ===============================================
async function main() {
  console.log("\n----- Promise: then / catch / finally -----");
  await demoThenCatch();

  console.log("\n----- Promise: chaining -----");
  await demoChaining();

  console.log("\n----- Promise: error in chain -----");
  await demoErrorChain();

  console.log("\n----- Promise: async / await -----");
  await demoAsyncAwait();

  console.log("\n----- Promise: all / allSettled / race / any -----");
  await demoCombinators();

  console.log("\n----- Promise: order of execution -----");
  await demoOrder();

  console.log("\n----- map / reduce -----");
  demoMapReduce();

  console.log("\n----- debounce / throttle -----");
  await demoDebounceThrottle();

  console.log("\n----- 5 array problems -----");
  demoArrayProblems();
}

main();
// 1. Two Sum (HashMap)
function twoSum(nums, target) {
  const map = new Map(); // value -> index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [];
}

// 2. Best Time to Buy and Sell Stock (Greedy / One Pass)
function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else {
      maxProfit = Math.max(maxProfit, price - minPrice);
    }
  }

  return maxProfit;
}

// 3. Contains Duplicate (HashSet)
function containsDuplicate(nums) {
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) {
      return true;
    }
    seen.add(num);
  }

  return false;
}

// 4. Product of Array Except Self (Prefix / Suffix)
function productExceptSelf(nums) {
  const n = nums.length;
  const result = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}

// 5. Maximum Subarray (Kadane's Algorithm)
function maxSubArray(nums) {
  let currentSum = nums[0]; // best sum ending at current position
  let maxSum = nums[0];     // best sum seen so far

  for (let i = 1; i < nums.length; i++) {
    const num = nums[i];

    // continue old subarray OR start a new one
    currentSum = Math.max(num, currentSum + num);

    // update overall best
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

// ---------- Test them ----------
console.log(twoSum([2, 7, 11, 15], 9));                 // [0, 1]
console.log(maxProfit([7, 1, 5, 3, 6, 4]));             // 5
console.log(containsDuplicate([1, 2, 3, 1]));           // true
console.log(productExceptSelf([1, 2, 3, 4]));           // [24, 12, 8, 6]
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
// Week 1: Hash Map / Set
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 217. Contains Duplicate (Easy) ----------
// Return true if any value appears more than once.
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
// Return true if t uses exactly the same letters as s.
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
        // Add 1 to the old count (start from 0 if the letter is new)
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
// Return the indexes of the two numbers that add up to target.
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
            // Return the earlier index and the current index
            return [map.get(need), i];
        }

        // Remember the current number and its index
        map.set(nums[i], i);
    }

    // No pair found
    return [];
};


// ---------- 49. Group Anagrams (Medium) ----------
// Put words made of the same letters into one group.
// Time: O(n * k log k), Space: O(n * k)
var groupAnagrams = function (strs) {
    // A Map stores: sorted letters -> list of matching words
    const map = new Map();

    // Visit each word one at a time
    for (const word of strs) {
        // Sort the letters, so anagrams get the same key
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

