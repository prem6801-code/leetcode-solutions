// Last updated: 19/12/2026, 22:47:00
1
2var isPrefixString = function(s, words) {
3    let str = "";
4
5    for (let word of words) {
6        str += word;
7
8        if (str === s) {
9            return true;
10        }
11
12        if (str.length > s.length) {
13            return false;
14        }
15    }
16
17    return false;
18};
19