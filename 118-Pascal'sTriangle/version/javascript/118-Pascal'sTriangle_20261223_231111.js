// Last updated: 23/12/2026, 23:11:11
1/**
2 * @param {number} numRows
3 * @return {number[][]}
4 */
5var generate = function (numRows) {
6    let ans = Array.from({ length: numRows  }, () => [])
7    for (let i = 0; i < numRows; i++) {
8        let prev = ans[i - 1] || null
9        if (!prev) {
10            ans[i] = [1]
11            continue
12        }
13        for (let j = 0; j <= i; j++) {
14            ans[i][j] = (ans[i - 1][j - 1] || 0) + (ans[i - 1][j] || 0)
15        }
16    }
17    return ans
18};