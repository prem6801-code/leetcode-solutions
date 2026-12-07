// Last updated: 08/12/2026, 00:32:04
1/**
2 * @param {string} s
3 * @return {string}
4 */
5var resultingString = function (s) {
6    let stack = [];
7    let compare = (a, b) => {
8        if ((a == "z" && b == "a") || (a == "a" && b == "z")) return true
9        return a.charCodeAt(0) - 1 == b.charCodeAt(0)
10    }
11
12    for (let i = 0; i < s.length; i++) {
13        let top = stack[stack.length - 1]
14        if (top) {
15            let diff = Math.abs(s[i].charCodeAt(0) - top.charCodeAt(0))
16            if (diff == 1 || diff == 25) {
17                stack.pop();
18            } else {
19                stack.push(s[i])
20            }
21        } else {
22            stack.push(s[i])
23        }
24    }
25
26    return stack.join("")
27};