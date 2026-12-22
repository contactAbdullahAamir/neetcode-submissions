class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map:Map<number, number> = new Map<number, number>;

        for (let i of nums) {
            map.set(i, (map.get(i) ?? 0) + 1);
        }
        const counts: number[][] = Array.from ({length: nums.length + 1}, () => []);
        for ( let [element, count] of map) {
            counts[count].push(element);
        }
        const result: number[] = [];
        for (let i = counts.length - 1; i > 0; i--) {
            for(const nums of counts[i]) {
                result.push(nums);
                if (result.length === k) {
                    return result;
                }
            }
        }
        return result;
    }
}
