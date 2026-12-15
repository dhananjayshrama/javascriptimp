// Week 12: Trie + Revision
// Definition: A Trie (prefix tree) stores words letter by letter.
// Words that share the same starting letters share the same path.
// Clues: prefix, dictionary, autocomplete
// Tip: Redo your weak problems without looking. Time yourself.
// On LeetCode, copy and submit only ONE class at a time.


// ---------- 208. Implement Trie (Medium) ----------
// Definition: Build a Trie with insert, search (full word) and startsWith (prefix).
// Idea: Each node has children (letter -> node) and a flag isEnd
// that says "a word ends here".
// Time: O(length of word) for every operation
var Trie = function () {
    this.root = { children: {}, isEnd: false };
};

Trie.prototype.insert = function (word) {
    let node = this.root;

    for (const ch of word) {
        // Create the letter node if it does not exist
        if (!node.children[ch]) {
            node.children[ch] = { children: {}, isEnd: false };
        }
        node = node.children[ch];
    }

    node.isEnd = true;                  // a word ends here
};

// Helper: walk the letters of a text. Return the last node, or null.
Trie.prototype.findNode = function (text) {
    let node = this.root;

    for (const ch of text) {
        if (!node.children[ch]) return null;    // path does not exist
        node = node.children[ch];
    }

    return node;
};

Trie.prototype.search = function (word) {
    const node = this.findNode(word);
    return node !== null && node.isEnd;         // must be a full word
};

Trie.prototype.startsWith = function (prefix) {
    return this.findNode(prefix) !== null;      // any word with this prefix
};


// ---------- 211. Design Add and Search Words Data Structure (Medium) * ----------
// Definition: Same as a Trie, but search can use "." which matches any letter.
// Idea: For a normal letter, follow that child. For ".", try EVERY child (DFS).
// Time: O(length of word) normally, more with many "."
var WordDictionary = function () {
    this.root = { children: {}, isEnd: false };
};

WordDictionary.prototype.addWord = function (word) {
    let node = this.root;

    for (const ch of word) {
        if (!node.children[ch]) {
            node.children[ch] = { children: {}, isEnd: false };
        }
        node = node.children[ch];
    }

    node.isEnd = true;
};

WordDictionary.prototype.search = function (word) {
    // i = position in the word, node = where we are in the Trie
    const dfs = (i, node) => {
        if (i === word.length) return node.isEnd;       // used all letters

        const ch = word[i];

        if (ch === ".") {
            // Dot matches any letter, so try every child
            for (const child of Object.values(node.children)) {
                if (dfs(i + 1, child)) return true;
            }
            return false;
        }

        // Normal letter: the child must exist
        if (!node.children[ch]) return false;
        return dfs(i + 1, node.children[ch]);
    };

    return dfs(0, this.root);
};