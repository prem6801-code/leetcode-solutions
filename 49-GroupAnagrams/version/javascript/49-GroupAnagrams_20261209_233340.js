// Last updated: 09/12/2026, 23:33:40
1/**
2 * @param {string[]} strs
3 * @return {string[][]}
4 */
5var groupAnagrams = function (strs) {
6    let map = {};
7    for (let str of strs) {
8        let arr = new Array(26).fill(0);
9        for (let ch of str) {
10            arr[ch.charCodeAt(0) - "a".charCodeAt(0)]++
11        }
12        let key = arr.join("-");
13        if (!(key in map)) {
14            map[key] = []
15        }
16        map[key].push(str)
17    }
18    return Object.values(map)
19};