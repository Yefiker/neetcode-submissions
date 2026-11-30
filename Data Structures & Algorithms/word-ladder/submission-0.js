class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord, endWord, wordList) {
        if (!wordList.includes(endWord)) return 0;
        const nei = new Map();

        const allWord = [beginWord, ...wordList];
        for (let word of allWord) {
            for (let j = 0; j < word.length; j++) {
                const pattern = word.slice(0, j) + '*' + word.slice(j + 1);

                if (!nei.has(pattern))  {
                    nei.set(pattern, []);
                }

                nei.get(pattern).push(word);
            }
        }

        const visited = new Set([beginWord]);
        const queue = [beginWord];
        let res = 1;

        while (queue.length > 0) {
            const levelSize = queue.length;

            for (let i = 0; i < levelSize; i++) {
                const word = queue.shift();
                if(word === endWord) return res;

                for (let j = 0; j < word.length; j++) {
                    const pattern = word.slice(0, j) + '*' + word.slice(j + 1);
                    for (const neiWord of nei.get(pattern) || []) {
                        if (!visited.has(neiWord)) {
                            visited.add(neiWord);
                            queue.push(neiWord);
                        }
                    }
                }
            }
            res++;
        }
        return 0;
    }
}
