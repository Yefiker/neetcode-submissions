# Number of Connected Components in an Undirected Graph

## Complexity

- **Time Complexity:** $O(V + E)$ — Where $V = n$ (vertices) and $E$ is the number of undirected edges. Building the bidirectional adjacency list takes $O(V + E)$, and each vertex and edge is visited at most once across all DFS traversals.
- **Space Complexity:** $O(V + E)$ — The adjacency list stores $V$ arrays and $2E$ edge entries, while the `visited` set and recursion call stack each require up to $O(V)$ space.

## Intuition

To count how many isolated subgraphs (connected components) exist among `n` nodes labeled `0` to `n - 1`:

- **Bidirectional Adjacency List:** Because edges are undirected, each `[u, v]` pair is added to both `adj[u]` and `adj[v]` so traversal can move freely in either direction.
- **Flood-Fill Counting via DFS:** Iterate sequentially through every node `i` from `0` to `n - 1`:
  - If `i` has not been visited yet, it belongs to a newly discovered component—increment `components` and launch `dfs(i)` to mark every node reachable from `i` as visited.
  - If `i` is already in `visited`, it was already absorbed into an earlier component, so skip it.
- **Isolated Nodes Handled Automatically:** Nodes with no edges (`adj[i] = []`) still trigger `if (!visited.has(i))`, incrementing `components` by `1` as their own single-node component.

## Common Pitfalls

- **Adding Only One Direction to the Adjacency List:** Pushing only `adj[u].push(v)` misses paths from `v` back to `u`, splitting a single connected component into multiple false components.
- **Iterating Over `edges` Instead of `0` to `n - 1`:** Looping only over nodes that appear in `edges` ignores isolated vertices with degree `0`, undercounting the total components.

## Solution

```javascript
class Solution {
  /**
   * @param {number} n
   * @param {number[][]} edges
   * @returns {number}
   */
  countComponents(n, edges) {
    // 1. Build undirected (bidirectional) adjacency list
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
      adj[u].push(v);
      adj[v].push(u);
    }

    const visited = new Set();
    let components = 0;

    // 2. Flood-fill all nodes belonging to the same connected component
    function dfs(node) {
      visited.add(node);
      for (const neighbor of adj[node]) {
        if (!visited.has(neighbor)) {
          dfs(neighbor);
        }
      }
    }

    // 3. Scan every vertex 0..n-1 to count distinct components
    for (let i = 0; i < n; i++) {
      if (!visited.has(i)) {
        components++;
        dfs(i);
      }
    }

    return components;
  }
}
```
