// Last updated: 21/12/2026, 23:43:24
1/**
2 * @param {number} m
3 * @param {number} n
4 * @return {number}
5 */
6var uniquePaths = function (m, n) {
7    let dirs = [[0, 1], [1, 0]];
8    let dp = Array.from({ length: m }, () => new Array(n))
9    let findPaths = (i, j) => {
10        if (i == m - 1 && j == n - 1) {
11            return 1
12        }
13
14        if (dp[i][j] !== undefined) {
15            return dp[i][j]
16        }
17
18        let ans = 0;
19        for (let [x, y] of dirs) {
20            let d1 = x + i, d2 = y + j;
21            if (d1 >= 0 && d2 >= 0 && d1 < m && d2 < n) {
22                ans += findPaths(d1, d2)
23            }
24        }
25        return dp[i][j] = ans;
26    }
27
28    return findPaths(0, 0)
29};