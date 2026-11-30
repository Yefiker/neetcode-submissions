# Word Ladder

## Complexity

- **Time Complexity:** $O(N \cdot L^2)$ — Where $N$ is the number of words in `wordList` (plus `beginWord`) and $L$ is the length of each word. Generating $L$ wildcard patterns of length $L$ for all $N$ words takes $O(N \cdot L^2)$ time, and BFS visits each word and each of its $L$ wildcard buckets at most once in $O(N \cdot L^2)$ time.
- **Space Complexity:** $O(N \cdot L^2)$ — The wildcard adjacency map stores $L$ pattern keys per word, each of length $L$, while the `visited` set and BFS `queue` each require up to $O(N \cdot L)$ space.

## Intuition

Finding the shortest single-letter transformation sequence from `beginWord` to `endWord` is an **unweighted shortest-path graph problem**, making **Breadth-First Search (BFS)** optimal because the first time BFS reaches `endWord` guarantees the minimum number of steps:

- **Fast-Fail Check:** If `endWord` is not present in `wordList`, no valid transformation sequence can exist—return `0` immediately.
- **Wildcard Pattern Adjacency Map (`*ot`):** Comparing every pair of words directly takes $O(N^2 \cdot L)$ time. Instead, we preprocess every word (including `beginWord`) by replacing each index `j` with `*` (e.g., `"hot"` → `"*ot"`, `"h*t"`, `"ho*"`) and grouping matching words in a `Map`. Words sharing a wildcard key differ by at most one character, enabling $O(1)$ bucket lookups during traversal.
- **Level-by-Level BFS:** Initialize `queue = [beginWord]`, `visited = new Set([beginWord])`, and `res = 1` (since `beginWord` counts as the first word in the sequence). Process nodes level by level (`levelSize = queue.length`), returning `res` immediately upon popping `endWord`, and incrementing `res` once after each complete BFS level.

## Common Pitfalls

- **Incrementing `res` Inside the Inner Word Loop Instead of Once Per BFS Level:** Placing `res++` inside `for (let i = 0; i < levelSize; i++)` or outside the `while` loop miscounts the path length. Increment `res++` once at the end of each `while` iteration after all words at the current distance level have been processed.
- **Marking Words Visited Upon Popping Instead of Pushing:** Adding `neiWord` to `visited` only after shifting it from `queue` allows multiple words in the same level to push the same neighbor simultaneously, causing duplicate queue entries and memory bloat. Always call `visited.add(neiWord)` immediately before `queue.push(neiWord)`.
- **Forgetting `return 0` After the `while` Loop:** If `endWord` is in `wordList` but unreachable due to disconnected components, the queue empties without hitting `word === endWord`—ensure `return 0` sits after the `while` loop.

## Solution

```javascript
class Solution {
  /**
   * @param {string} beginWord
   * @param {string} endWord
   * @param {string[]} wordList
   * @return {number}
   */
  ladderLength(beginWord, endWord, wordList) {
    if (!wordList.includes(endWord)) return 0;

    // 1. Build wildcard pattern adjacency map: pattern -> [matching words]
    const nei = new Map();
    const allWords = [beginWord, ...wordList];

    for (const word of allWords) {
      for (let j = 0; j < word.length; j++) {
        const pattern = word.slice(0, j) + "*" + word.slice(j + 1);
        if (!nei.has(pattern)) {
          nei.set(pattern, []);
        }
        nei.get(pattern).push(word);
      }
    }

    // 2. Level-by-level BFS for shortest transformation sequence
    const visited = new Set([beginWord]);
    const queue = [beginWord];
    let res = 1;

    while (queue.length > 0) {
      const levelSize = queue.length;

      for (let i = 0; i < levelSize; i++) {
        const word = queue.shift();
        if (word === endWord) return res;

        for (let j = 0; j < word.length; j++) {
          const pattern = word.slice(0, j) + "*" + word.slice(j + 1);
          for (const neiWord of nei.get(pattern) || []) {
            if (!visited.has(neiWord)) {
              visited.add(neiWord);
              queue.push(neiWord);
            }
          }
        }
      }

      res++;
    }

    return 0;
  }
}
```
