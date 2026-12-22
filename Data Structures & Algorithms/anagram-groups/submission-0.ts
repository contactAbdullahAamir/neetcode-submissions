class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string[], string[]>

        for (let s of strs) {
            const count = new Array(26).fill(0);
            for (let i = 0; i < s.length; i++) {
      count[s.charCodeAt(i) - 97] += 1;
    }
            const key = count.join(',');

            if (map[key] == undefined) {
                map[key] = [];
            }
            map[key].push(s);
        }
        return Object.values(map);
    }
}
