// Last updated: 23/12/2026, 22:28:11
1/**
2 * @param {number[]} nums
3 * @return {number}
4 */
5var majorityElement = function (nums) {
6    let element, count = 0;
7    for (let num of nums) {
8        if (count == 0) element = num;
9        if (element == num) count++;
10        else count--
11    }
12    return element
13};