// Week 6: Linked List, Fast & Slow Pointers
// Definition: A linked list is a chain of nodes. Each node has a value (val)
// and a link to the next node (next). Fast & slow: one pointer moves 1 step,
// the other moves 2 steps.
// Clues: cycle, middle, linked list
// Tip: O(1) space. A dummy node simplifies edge cases.
// On LeetCode, ListNode is already given. Do NOT paste it there.

function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val);
    this.next = (next === undefined ? null : next);
}


// ---------- 206. Reverse Linked List (Easy) ----------
// Definition: Reverse the direction of all links.
// Idea: Walk through the list and point each node to the one before it.
// Time: O(n), Space: O(1)
var reverseList = function (head) {
    let prev = null;
    let current = head;

    while (current !== null) {
        const next = current.next;      // save the next node
        current.next = prev;            // turn the link backward
        prev = current;                 // move prev forward
        current = next;                 // move current forward
    }

    return prev;                        // prev is the new head
};


// ---------- 876. Middle of the Linked List (Easy) ----------
// Definition: Return the middle node (the second one if there are two).
// Idea: When fast reaches the end, slow (half the speed) is at the middle.
// Time: O(n), Space: O(1)
var middleNode = function (head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;               // 1 step
        fast = fast.next.next;          // 2 steps
    }

    return slow;
};


// ---------- 141. Linked List Cycle (Easy) ----------
// Definition: Return true if the list loops back to an earlier node.
// Idea: If there is a cycle, the fast pointer will catch the slow pointer.
// Time: O(n), Space: O(1)
var hasCycle = function (head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;                // they met, so there is a cycle
        }
    }

    return false;                       // fast reached the end
};


// ---------- 21. Merge Two Sorted Lists (Easy) * ----------
// Definition: Join two sorted lists into one sorted list.
// Idea: Use a dummy node. Always attach the smaller front node.
// Time: O(n + m), Space: O(1)
var mergeTwoLists = function (list1, list2) {
    const dummy = new ListNode(0);      // fake start node
    let tail = dummy;

    while (list1 !== null && list2 !== null) {
        if (list1.val <= list2.val) {
            tail.next = list1;
            list1 = list1.next;
        } else {
            tail.next = list2;
            list2 = list2.next;
        }
        tail = tail.next;
    }

    // Attach whatever is left
    tail.next = list1 !== null ? list1 : list2;

    return dummy.next;                  // skip the dummy node
};