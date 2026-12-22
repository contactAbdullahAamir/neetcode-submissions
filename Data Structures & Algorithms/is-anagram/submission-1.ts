class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length != t.length) {
            return false;
        }
        const count = new Int32Array(26);
        for (let i = 0; i < s.length; i++) {
            let sIdx = s.charCodeAt(i) - 97;
            let tIdx = t.charCodeAt(i) - 97;
            count[sIdx]++;
            count[tIdx]--;
        }
        return count.every((val) => val === 0);
    }
}
