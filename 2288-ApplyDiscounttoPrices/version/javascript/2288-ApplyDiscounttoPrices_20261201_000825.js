// Last updated: 01/12/2026, 00:08:25
1/**
2 * @param {string} sentence
3 * @param {number} discount
4 * @return {string}
5 */
6var discountPrices = function (sentence, discount) {
7    return sentence.split(" ").map((item) => {
8        if (item[0] == "$") {
9            let num = item.slice(1);
10            if (!/^\d+$/.test(num)) return item;
11            return "$" + (Number(num) * (1 - discount / 100)).toFixed(2);
12        } else {
13            return item
14        }
15    }).join(" ")
16};