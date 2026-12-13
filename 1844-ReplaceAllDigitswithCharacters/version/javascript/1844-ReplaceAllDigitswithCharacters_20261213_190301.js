// Last updated: 13/12/2026, 19:03:01
1/**
2 * @param {string} s
3 * @return {string}
4 */
5var replaceDigits = function (s) {
6    let str = ""
7    for (let i = 0; i < s.length; i++) {
8        if (i % 2 !== 0) {
9            str += String.fromCharCode(s[i - 1].charCodeAt(0) + Number(s[i]))
10        } else {
11            str += s[i]
12        }
13    }
14    return str
15};