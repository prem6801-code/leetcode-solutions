// Last updated: 01/12/2026, 23:11:29
1/**
2 * @param {number} n
3 * @param {number} a
4 * @param {number} b
5 * @param {number} c
6 * @return {number}
7 */
8var nthUglyNumber = function (n, a, b, c) {
9    // let i = 1;
10    // while (true) {
11    //     if (n == 0) {
12    //         return i - 1
13    //     }
14    //     if (i % a == 0 || i % b == 0 || i % c == 0) {
15    //         n--
16    //     }
17    //     i++;
18    // }
19    let findGcd = (a, b) => {
20        while (b !== 0) {
21            let temp = b;
22            b = a % b;
23            a = temp;
24        }
25        return a;
26    }
27
28    let findLcm = (a, b) => Math.abs(a * b) / findGcd(a, b);
29    let ab = findLcm(a, b);
30    let bc = findLcm(b, c);
31    let ac = findLcm(a, c)
32    let abc = findLcm(ab, c)
33
34    let count = (x) => {
35        return Math.floor(x / a)
36            + Math.floor(x / b)
37            + Math.floor(x / c)
38            - Math.floor(x / ab)
39            - Math.floor(x / bc)
40            - Math.floor(x / ac)
41            + Math.floor(x / abc);
42    };
43
44
45    let start = 1
46    let end = 2 * (10 ** 9)
47
48    while (start < end) {
49        let mid = Math.floor((start + end) / 2);
50        let ct = count(mid);
51
52        if (ct >= n) {
53            end = mid
54        } else {
55            start = mid + 1
56        }
57    }
58
59    return start
60};