class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let start: number = 0;
        let end: number = heights.length - 1;
        let maxAmount: number = 0
        while(start < end) {
            let amount = (end - start) * Math.min(heights[start], heights[end]);
            maxAmount = Math.max(maxAmount, amount)
            if(heights[start] <= heights[end]) {
                start++;
            }
            else {
                end--;
            }
        }

        return maxAmount;
    }
}
