// Week 8: Trees: DFS / BFS
// Definition: A tree node has a value (val), a left child and a right child.
// DFS goes deep first. BFS goes level by level.
// Clues: depth, levels, tree path
// Tip: Write the null base case first. For 98, pass min and max limits.
// On LeetCode, TreeNode is already given. Do NOT paste it there.

function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
}


// ---------- 226. Invert Binary Tree (Easy) * ----------
// Definition: Swap the left and right child of every node (mirror the tree).
// Time: O(n), Space: O(h)
var invertTree = function (root) {
    if (root === null) return null;         // base case

    // Swap the children
    const temp = root.left;
    root.left = root.right;
    root.right = temp;

    // Do the same for both children
    invertTree(root.left);
    invertTree(root.right);

    return root;
};


// ---------- 104. Maximum Depth of Binary Tree (Easy) ----------
// Definition: Count how many levels the tree has.
// Idea: Depth = 1 + the bigger depth of the left and right sides.
// Time: O(n), Space: O(h)
var maxDepth = function (root) {
    if (root === null) return 0;            // base case: empty tree

    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
};


// ---------- 102. Binary Tree Level Order Traversal (Medium) ----------
// Definition: Return the values level by level, from top to bottom.
// Idea: BFS with a queue. Process one full level at a time.
// Time: O(n), Space: O(n)
var levelOrder = function (root) {
    if (root === null) return [];

    const res = [];
    const queue = [root];

    while (queue.length > 0) {
        const size = queue.length;          // number of nodes in this level
        const level = [];

        for (let i = 0; i < size; i++) {
            const node = queue.shift();
            level.push(node.val);

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }

        res.push(level);
    }

    return res;
};


// ---------- 98. Validate Binary Search Tree (Medium) ----------
// Definition: In a BST, every left value is smaller and every right value
// is bigger than the node.
// Idea: Pass a min and max limit down. Each node must stay inside its limits.
// Time: O(n), Space: O(h)
var isValidBST = function (root) {
    const check = (node, min, max) => {
        if (node === null) return true;                 // empty is valid

        // Value must be strictly between min and max
        if (node.val <= min || node.val >= max) return false;

        // Left side: max becomes node.val. Right side: min becomes node.val
        return check(node.left, min, node.val) &&
               check(node.right, node.val, max);
    };

    return check(root, -Infinity, Infinity);
};