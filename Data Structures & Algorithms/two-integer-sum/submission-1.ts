class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const hashmap = new Map<number,number>();
        for (let i = 0; i < nums.length; i++) {
            hashmap[nums[i]] = i;
        }

        for (let i = 0; i < nums.length; i++) {
            let difference = target - nums[i];
            if (hashmap[difference] != i && hashmap[difference] != undefined) {
                return [i, hashmap[difference]];
            }
        }
        return [];
    }
}
