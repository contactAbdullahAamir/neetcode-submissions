class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let maxLength = 0;
        let start = 0;
        let end = 0;
        const seen = new Set<string>();

        while (end < s.length) {
            const ch = s[end]!;

            while (seen.has(ch)) {
                seen.delete(s[start]!);
                start++;
            }

            seen.add(ch);
            maxLength = Math.max(maxLength, end - start + 1);
            end++;
        }

        return maxLength;
    }
}