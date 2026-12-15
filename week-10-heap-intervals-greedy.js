// Week 10: Heap, Intervals, Greedy
// Definition: Heap = always gives the smallest (or biggest) item fast.
// Greedy = pick the best safe choice at each step.
// Clues: top K, overlap, intervals, jump
// Tip: JavaScript has no built-in heap, so we write a MinHeap class.
// On LeetCode, paste MinHeap above the function that uses it.


// ---------- MinHeap class (used by 215) ----------
// The smallest number is always at index 0.
class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    peek() {
        return this.heap[0];                // smallest value
    }

    push(val) {
        this.heap.push(val);                // add at the end
        let i = this.heap.length - 1;

        // Move up while smaller than the parent
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.heap[parent] <= this.heap[i]) break;
            [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
            i = parent;
        }
    }

    pop() {
        const top = this.heap[0];
        const last = this.heap.pop();

        if (this.heap.length > 0) {
            this.heap[0] = last;            // move last item to the top
            let i = 0;

            // Move down while bigger than a child
            while (true) {
                const left = 2 * i + 1;
                const right = 2 * i + 2;
                let smallest = i;

                if (left < this.heap.length && this.heap[left] < this.heap[smallest]) smallest = left;
                if (right < this.heap.length && this.heap[right] < this.heap[smallest]) smallest = right;
                if (smallest === i) break;

                [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
                i = smallest;
            }
        }

        return top;
    }
}


// ---------- 215. Kth Largest Element in an Array (Medium) ----------
// Definition: Find the kth biggest number.
// Idea: Keep a min heap of size k. It holds the k biggest numbers,
// and its top is the kth largest.
// Time: O(n log k), Space: O(k)
var findKthLargest = function (nums, k) {
    const heap = new MinHeap();

    for (const num of nums) {
        heap.push(num);

        // Too many items, remove the smallest
        if (heap.size() > k) {
            heap.pop();
        }
    }

    return heap.peek();
};


// ---------- 347. Top K Frequent Elements (Medium) * ----------
// Definition: Return the k numbers that appear most often.
// Idea: Count each number, then put numbers in buckets by their count
// (bucket index = how many times). Read buckets from the biggest count.
// Time: O(n), Space: O(n)
var topKFrequent = function (nums, k) {
    const count = new Map();                // number -> times seen
    for (const num of nums) {
        count.set(num, (count.get(num) || 0) + 1);
    }

    // buckets[i] = list of numbers that appear exactly i times
    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, times] of count) {
        buckets[times].push(num);
    }

    const res = [];
    for (let i = buckets.length - 1; i >= 0 && res.length < k; i--) {
        for (const num of buckets[i]) {
            res.push(num);
            if (res.length === k) break;
        }
    }

    return res;
};


// ---------- 56. Merge Intervals (Medium) ----------
// Definition: Join all overlapping intervals.
// Idea: Sort by start. If the next interval starts before the last one
// ends, they overlap, so extend the end. Otherwise add a new interval.
// Time: O(n log n), Space: O(n)
var merge = function (intervals) {
    intervals.sort((a, b) => a[0] - b[0]);      // sort by start

    const res = [intervals[0]];

    for (let i = 1; i < intervals.length; i++) {
        const last = res[res.length - 1];
        const current = intervals[i];

        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1]);    // overlap, extend the end
        } else {
            res.push(current);                          // no overlap, new interval
        }
    }

    return res;
};


// ---------- 55. Jump Game (Medium) ----------
// Definition: Each number is the max jump length from that spot.
// Can we reach the last index?
// Idea: Track the farthest index we can reach. If we stand on an index
// beyond that, we are stuck.
// Time: O(n), Space: O(1)
var canJump = function (nums) {
    let farthest = 0;

    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) return false;                 // cannot reach this index

        farthest = Math.max(farthest, i + nums[i]);     // update the reach
    }

    return true;
};