class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const ans: number[] = new Array(nums.length).fill(1);

        for (let i = 1; i < nums.length; i++) {
            ans[i] = ans[i - 1] * nums[i - 1];
        }
        let suffix = 1;
        for (let i = nums.length - 2; i >= 0; i--) {
            suffix = suffix * nums[i + 1]
            ans[i] = ans[i] * suffix;
        }

        return ans;
    }
}
