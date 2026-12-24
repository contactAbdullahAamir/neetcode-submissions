class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let minBuy: number = prices[0];
        let maxProfit: number = 0
        for(let i = 0; i < prices.length - 1; i++) {
            let buy = prices[i]
            minBuy = Math.min(minBuy, buy)
            let sell = prices[i + 1];
            let profit = sell - minBuy;
            maxProfit = Math.max(profit, maxProfit);
        }

        return maxProfit;
    }
}
