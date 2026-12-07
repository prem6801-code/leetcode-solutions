// Last updated: 08/12/2026, 00:32:35
1/**
2 * @param {string} s
3 * @return {string}
4 */
5var resultingString = function (s) {
6    let stack = [];
7
8    for (let char of s) {
9        let top = stack[stack.length - 1];
10
11        if (top) {
12            let diff = Math.abs(char.charCodeAt(0) - top.charCodeAt(0));
13
14            if (diff === 1 || diff === 25) {
15                stack.pop();
16                continue;
17            }
18        }
19
20        stack.push(char);
21    }
22
23    return stack.join("");
24};