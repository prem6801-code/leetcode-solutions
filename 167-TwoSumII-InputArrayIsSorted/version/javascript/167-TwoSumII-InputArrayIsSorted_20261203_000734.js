// Last updated: 03/12/2026, 00:07:34
1var twoSum = function (nums, target) {
2    for (let i = 0; i < nums.length - 1; i++) {
3        let complement = target - nums[i];
4
5        let left = i + 1;
6        let right = nums.length - 1;
7
8        while (left <= right) {
9            let mid = Math.floor((left + right) / 2);
10
11            if (nums[mid] === complement) {
12                return [i + 1, mid + 1];
13            } else if (nums[mid] < complement) {
14                left = mid + 1;
15            } else {
16                right = mid - 1;
17            }
18        }
19    }
20};