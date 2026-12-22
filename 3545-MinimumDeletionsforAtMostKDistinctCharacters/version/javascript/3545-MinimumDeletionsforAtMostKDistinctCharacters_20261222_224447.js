// Last updated: 22/12/2026, 22:44:47
1/**
2 * @param {string} s
3 * @param {number} k
4 * @return {number}
5 */
6var minDeletion = function (s, k) {
7    let chArray = new Array(26).fill(0)
8
9    for (let ch of s) {
10        chArray[ch.charCodeAt(0) - "a".charCodeAt(0)]++
11    }
12
13    chArray.sort((a, b) => b - a)
14    let i = 0;
15    while (i < k) {
16        i++;
17    }
18    let j = 0
19    while (chArray[i] !== 0) {
20        j += chArray[i]
21        i++;
22    }
23    return j
24};