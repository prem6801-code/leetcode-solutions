// Last updated: 30/11/2026, 23:17:38
1/**
2 * @param {number} n
3 * @param {number} discount
4 * @param {number[]} products
5 * @param {number[]} prices
6 */
7var Cashier = function (n, discount, products, prices) {
8    this.n = n;
9    this.discount = discount;
10    this.priceMap = new Map();
11    this.currentCustomer = 0;
12
13    for (let i = 0; i < products.length; i++) {
14        this.priceMap.set(products[i], prices[i])
15    }
16};
17
18/** 
19 * @param {number[]} product 
20 * @param {number[]} amount
21 * @return {number}
22 */
23Cashier.prototype.getBill = function (product, amount) {
24    let ans = 0;
25    this.currentCustomer++;
26    for (let i = 0; i < product.length; i++) {
27        ans += this.priceMap.get(product[i]) * amount[i]
28    }
29    return this.currentCustomer % this.n == 0 ? ans * (1 - (this.discount / 100)) : ans;
30};
31
32/** 
33 * Your Cashier object will be instantiated and called as such:
34 * var obj = new Cashier(n, discount, products, prices)
35 * var param_1 = obj.getBill(product,amount)
36 */