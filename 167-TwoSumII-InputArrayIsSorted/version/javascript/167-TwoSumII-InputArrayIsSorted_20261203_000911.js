// Last updated: 03/12/2026, 00:09:11
1/**
2 * @param {number[]} numbers
3 * @param {number} target
4 * @return {number[]}
5 */
6
7var twoSum = function (nums, target) {
8    let start = 0;
9    let end = nums.length - 1;
10
11    while (start < end) {
12        let sum = nums[start] + nums[end];
13
14        if (sum === target) {
15            return [start + 1, end + 1];
16        }
17        else if (sum > target) {
18            end--;
19        }
20        else {
21            start++;
22        }
23    }
24};