// Week 9: Graphs
// Definition: A graph is points (nodes) connected by lines (edges).
// Visit every connected item once, using DFS or BFS.
// Clues: islands, prerequisites, connected
// Tip: O(V + E). Mark visited when you ADD to the queue.
// On LeetCode, copy and submit only ONE function at a time.


// ---------- 200. Number of Islands (Medium) ----------
// Definition: Count the groups of connected '1' (land) in a grid.
// Idea: When we find land, count 1 island and sink all connected land
// (turn it into '0') with DFS, so it is not counted again.
// Time: O(rows * cols), Space: O(rows * cols)
var numIslands = function (grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    let count = 0;

    const sink = (r, c) => {
        // Stop if outside the grid or not land
        if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") {
            return;
        }

        grid[r][c] = "0";       // mark as visited
        sink(r + 1, c);
        sink(r - 1, c);
        sink(r, c + 1);
        sink(r, c - 1);
    };

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === "1") {
                count++;        // found a new island
                sink(r, c);     // remove the whole island
            }
        }
    }

    return count;
};


// ---------- 994. Rotting Oranges (Medium) ----------
// Definition: Each minute, rotten oranges (2) rot their fresh neighbours (1).
// Return the minutes until no fresh orange is left, or -1 if impossible.
// Idea: BFS starting from ALL rotten oranges together, level by level.
// Time: O(rows * cols), Space: O(rows * cols)
var orangesRotting = function (grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const queue = [];
    let fresh = 0;

    // Find all rotten oranges and count the fresh ones
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) queue.push([r, c]);
            else if (grid[r][c] === 1) fresh++;
        }
    }

    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let minutes = 0;
    let head = 0;       // front of the queue

    while (head < queue.length && fresh > 0) {
        const size = queue.length - head;       // oranges in this minute

        for (let i = 0; i < size; i++) {
            const [r, c] = queue[head++];

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] === 1) {
                    grid[nr][nc] = 2;           // becomes rotten
                    fresh--;
                    queue.push([nr, nc]);
                }
            }
        }

        minutes++;
    }

    return fresh === 0 ? minutes : -1;
};


// ---------- 207. Course Schedule (Medium) ----------
// Definition: Some courses need other courses first. Can we finish all?
// Idea: Topological sort. Take courses with no prerequisites first,
// and unlock the courses that depend on them. If we take all, return true.
// Time: O(V + E), Space: O(V + E)
var canFinish = function (numCourses, prerequisites) {
    const graph = Array.from({ length: numCourses }, () => []);   // course -> next courses
    const indegree = new Array(numCourses).fill(0);               // prerequisites left

    for (const [course, pre] of prerequisites) {
        graph[pre].push(course);
        indegree[course]++;
    }

    // Start with courses that have no prerequisites
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (indegree[i] === 0) queue.push(i);
    }

    let taken = 0;
    let head = 0;

    while (head < queue.length) {
        const course = queue[head++];
        taken++;

        for (const next of graph[course]) {
            indegree[next]--;
            if (indegree[next] === 0) queue.push(next);   // all prerequisites done
        }
    }

    // If a cycle exists, some courses are never taken
    return taken === numCourses;
};


// ---------- 547. Number of Provinces (Medium) ----------
// Definition: isConnected[i][j] = 1 means city i and j are connected.
// Count the groups of connected cities.
// Idea: DFS from each unvisited city and mark the whole group as visited.
// Time: O(n^2), Space: O(n)
var findCircleNum = function (isConnected) {
    const n = isConnected.length;
    const visited = new Array(n).fill(false);
    let provinces = 0;

    const dfs = (city) => {
        visited[city] = true;

        for (let other = 0; other < n; other++) {
            if (isConnected[city][other] === 1 && !visited[other]) {
                dfs(other);
            }
        }
    };

    for (let i = 0; i < n; i++) {
        if (!visited[i]) {
            provinces++;        // new group found
            dfs(i);             // mark the whole group
        }
    }

    return provinces;
};