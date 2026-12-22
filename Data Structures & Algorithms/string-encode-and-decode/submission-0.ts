class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedStr: string = "";
        for (let str of strs) {
            let newStr = `${str.length}#` + str;
            encodedStr += newStr;
        }
        return encodedStr
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
    const decodedStr: string[] = [];
    let start = 0;

    while (start < str.length) {
        let wordend = start;
        while (wordend < str.length && str[wordend] !== '#') {
            wordend++;
        }
        if (wordend >= str.length) break;

        const size = Number(str.slice(start, wordend));
        const wordStart = wordend + 1;
        const wordEnd = wordStart + size;

        decodedStr.push(str.slice(wordStart, wordEnd));
        start = wordEnd;
    }

    return decodedStr;
}
}
