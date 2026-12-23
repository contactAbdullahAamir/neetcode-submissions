class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let start: number = 0;
        

        const noSpaces = s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
        let end: number = noSpaces.length - 1;
        while (start < end) {
            if (noSpaces[start] != noSpaces[end]) {
                return false;
            }
            start++;
            end--;
        }
        return true;
    }
}
