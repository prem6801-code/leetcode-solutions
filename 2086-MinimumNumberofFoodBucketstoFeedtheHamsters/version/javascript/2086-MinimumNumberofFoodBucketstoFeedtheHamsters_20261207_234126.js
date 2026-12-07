// Last updated: 07/12/2026, 23:41:26
1/**
2 * @param {string} hamsters
3 * @return {number}
4 */
5var minimumBuckets = function (hamsters) {
6    hamsters = hamsters.split("")
7    let buckets = 0
8    for (let i = 0; i < hamsters.length; i++) {
9        if (hamsters[i] == "." || hamsters[i] == "B") continue;
10
11        if (hamsters[i] == "H" && (hamsters[i - 1] == "B")) {
12            continue;
13        } else if (hamsters[i] == "H" && hamsters[i + 1] == ".") {
14            hamsters[i + 1] = "B"
15            buckets++;
16        } else if (hamsters[i] == "H" && hamsters[i - 1] === ".") {
17            hamsters[i - 1] = "B"
18            buckets++;
19        } else {
20            return -1
21        }
22    }
23    return buckets;
24};