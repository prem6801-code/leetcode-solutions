// Last updated: 23/12/2026, 22:44:57
1/**
2 * @param {number[]} nums
3 * @return {number[]}
4 */
5var rearrangeArray = function (nums) {
6    let arr = new Array(nums.length);
7    let i = 0;
8    let j = 0;
9    let k = 0;
10    while (i < nums.length) {
11        while (nums[j] < 0) j++;
12        while (nums[k] > 0) k++;
13        // console.log(j, k)
14        arr[i] = nums[j]
15        arr[i + 1] = nums[k]
16        i = i + 2;
17        j++;
18        k++;
19    }
20    return arr
21};