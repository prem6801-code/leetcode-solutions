// Last updated: 08/12/2026, 00:25:04
1/**
2 * @param {string} s
3 * @return {string}
4 */
5var resultingString = function (s) {
6    let stack = [];
7    // console.log("z".charCodeAt(0) % "z".charCodeAt(0), "a".charCodeAt(0) % "z".charCodeAt(0))
8    let compare = (a, b) => {
9        if ((a == "z" && b == "a") || (a == "a" && b == "z")) return true
10        return a.charCodeAt(0) - 1 == b.charCodeAt(0)
11    }
12
13    for (let i = 0; i < s.length; i++) {
14        let top = stack[stack.length - 1]
15        if (top && (compare(s[i], top) || compare(top, s[i]))) {
16            stack.pop();
17        } else {
18            stack.push(s[i])
19        }
20    }
21
22    return stack.join("")
23};