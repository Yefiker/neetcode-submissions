class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const parent = Array.from({ length: edges.length + 1}, (_, i) => i);
        const rank = new Array(edges.length + 1).fill(1);

        function find(node) {
            let p = parent[node];
            while (p !== parent[p]) {
                parent[p] = parent[parent[p]];
                p = parent[p];
            }
            return p;
        }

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

        for (const [u, v] of edges) {
            if (!union(u, v)) return [u, v];
        }
    }
}
