class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const set: Set<number> = new Set (nums);
        let longest: number = 0
        for (let num of nums) {
            if(!set.has(num - 1)) {
                let current: number = 0;
                while (set.has(num + current)) {
                    current++;
                    longest = Math.max(current, longest);
                }
            }
        }
        return longest;
    }
}
