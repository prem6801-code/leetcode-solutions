// Last updated: 01/12/2026, 01:26:04
1/**
2 * @param {number} m
3 * @param {number} n
4 * @return {number}
5 */
6
7
8var uniquePaths = function (m, n) {
9    let dirs = [[0, 1], [1, 0]];
10    let dp = Array.from({ length: m }, () => new Array(n))
11    let dfs = (i, j) => {
12        if (i == m - 1 && j == n - 1) {
13            return 1
14        }
15
16        if (dp[i][j] !== undefined) {
17            return dp[i][j]
18        }
19
20        let ways = 0
21        for (let [x, y] of dirs) {
22            let newX = i + x, newY = j + y;
23            if (newX >= 0 && newY >= 0 && newX < m && newY < n) {
24                ways += dfs(newX, newY)
25            }
26        }
27        return dp[i][j] = ways
28    }
29    return dfs(0, 0)
30};