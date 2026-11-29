# Redundant Connection

## Complexity

- **Time Complexity:** $O(V \cdot \alpha(V))$ — Where $V = \text{edges.length}$ is the number of vertices and $\alpha(V)$ is the inverse Ackermann function (effectively $O(1)$ amortized per operation due to Path Compression and Union by Rank), yielding near-linear $O(V)$ runtime overall.
- **Space Complexity:** $O(V)$ — Stores the 1-indexed `parent` and `rank` arrays of size `edges.length + 1`, requiring no adjacency list or recursion stack.

## Intuition

A valid tree with $N$ nodes has $N - 1$ edges. Because this graph started as a tree with one extra edge added, the number of nodes equals `edges.length` ($N = (N - 1) + 1$). We can detect the exact redundant edge using **Disjoint Set Union (Union-Find)**:

- **1-Indexed Initialization:** Nodes are labeled `1` to `N`, so we initialize `parent` and `rank` arrays of length `edges.length + 1`, where each node starts as its own root leader (`parent[i] = i`) with component size `rank[i] = 1`.
- **Path Compression (`find`):** Walks up `parent` pointers to find a node's root leader while flattening intermediate pointers (`parent[p] = parent[parent[p]]`) for near-$O(1)$ future lookups.
- **Union by Rank (`union`):** Finds the root leaders `p1` and `p2` of endpoints `u` and `v`:
  - If `p1 === p2`, `u` and `v` are already connected by an earlier path—adding `[u, v]` closes a cycle, so `union` returns `false`.
  - Otherwise, attaches the smaller component under the larger component's root and updates `rank`.
- **First Cycle-Closing Edge:** Processing `edges` from left to right guarantees that the first edge where `union(u, v)` returns `false` is the last edge appearing in the cycle.

## Common Pitfalls

- **Off-by-One Array Sizing (0-Indexed vs. 1-Indexed):** Nodes are numbered `1` through `edges.length`. Allocating size `edges.length` instead of `edges.length + 1` causes out-of-bounds `undefined` lookups on node `N`.
- **Omitting `return true` at the End of `union`:** Forgetting `return true` after merging two distinct components makes `union(u, v)` return `undefined`, causing `!union(u, v)` to falsely flag the very first edge as redundant.

## Solution

```javascript
class Solution {
  /**
   * @param {number[][]} edges
   * @return {number[]}
   */
  findRedundantConnection(edges) {
    // A tree with N nodes plus 1 extra edge has N = edges.length nodes (1-indexed)
    const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
    const rank = new Array(edges.length + 1).fill(1);

    // Find root leader with path compression
    function find(node) {
      let p = parent[node];
      while (p !== parent[p]) {
        parent[p] = parent[parent[p]];
        p = parent[p];
      }
      return p;
    }

    // Merge two components by rank; returns false if already connected (cycle)
    function union(n1, n2) {
      const p1 = find(n1);
      const p2 = find(n2);

      if (p1 === p2) return false;

      if (rank[p1] > rank[p2]) {
        parent[p2] = p1;
        rank[p1] += rank[p2];
      } else {
        parent[p1] = p2;
        rank[p2] += rank[p1];
      }
      return true;
    }

    // Return the first edge that connects two already-connected nodes
    for (const [u, v] of edges) {
      if (!union(u, v)) return [u, v];
    }
  }
}
```
