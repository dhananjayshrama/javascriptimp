// Week 5: Stack / Monotonic Stack
// Definition: A stack is "last in, first out". Keep waiting items in it.
// Clues: brackets, next greater, temperature
// Tip: O(n). Each item is pushed and popped at most once. Store indexes.
// On LeetCode, copy and submit only ONE solution at a time.


// ---------- 20. Valid Parentheses (Easy) ----------
// Definition: Check that every bracket is closed in the correct order.
// Idea: Push opening brackets. For a closing bracket, the top of the
// stack must be its matching opening bracket.
// Time: O(n), Space: O(n)
var isValid = function (s) {
    const stack = [];
    const pairs = { ")": "(", "]": "[", "}": "{" };   // closing -> opening

    for (const ch of s) {
        if (pairs[ch]) {
            // Closing bracket: top must match
            if (stack.pop() !== pairs[ch]) {
                return false;
            }
        } else {
            // Opening bracket: wait in the stack
            stack.push(ch);
        }
    }

    // Stack must be empty (nothing left open)
    return stack.length === 0;
};


// ---------- 155. Min Stack (Medium) * ----------
// Definition: A stack that can also give the smallest value in O(1).
// Idea: Store each value together with the smallest value so far.
// Time: O(1) for every operation
var MinStack = function () {
    this.stack = [];    // each item is [value, minSoFar]
};

MinStack.prototype.push = function (val) {
    const min = this.stack.length === 0
        ? val
        : Math.min(val, this.stack[this.stack.length - 1][1]);
    this.stack.push([val, min]);
};

MinStack.prototype.pop = function () {
    this.stack.pop();
};

MinStack.prototype.top = function () {
    return this.stack[this.stack.length - 1][0];
};

MinStack.prototype.getMin = function () {
    return this.stack[this.stack.length - 1][1];
};


// ---------- 739. Daily Temperatures (Medium) ----------
// Definition: For each day, find how many days to wait for a warmer day.
// Idea: Keep a stack of day indexes still waiting. When today is warmer
// than the day on top, that day gets its answer.
// Time: O(n), Space: O(n)
var dailyTemperatures = function (temperatures) {
    const result = new Array(temperatures.length).fill(0);
    const stack = [];   // indexes of days waiting for a warmer day

    for (let i = 0; i < temperatures.length; i++) {
        // Today is warmer than the waiting day on top
        while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            const day = stack.pop();
            result[day] = i - day;      // days waited
        }

        // Today now waits for a warmer day
        stack.push(i);
    }

    return result;
};