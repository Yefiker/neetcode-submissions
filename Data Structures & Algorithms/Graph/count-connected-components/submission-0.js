class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n, edges) {
        const adj = Array.from({ length: n}, () => []);
        for (const [u, v] of edges) {
            adj[u].push(v);
            adj[v].push(u);
        }

        const visited = new Set();
        let components = 0;

        function dfs(node) {
            visited.add(node);
            for (const neighbor of adj[node]) {
                if (!visited.has(neighbor)) {
                    dfs(neighbor);
                }
            }
        }

        for (let i = 0; i < n; i++) {
            if (!visited.has(i)) {
                components++;
                dfs(i);
            }
        }
        return components;
    }
}
