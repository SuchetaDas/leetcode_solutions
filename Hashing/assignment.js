// 1. largest Subarray zero sum
// Brute force method:
const subarrayZeroSumBF = (arr) => {
    let n = arr.length;
    let maxLen = 0;
    for(let i = 0; i < n; i++){
        let curSum = 0;
        for(let j = i; j < n; j++){
            curSum += arr[j];
            if(curSum === 0){
                maxLen = Math.max(maxLen, j-i+1)
            }
        }
    }
    return maxLen;
}

// using prefix-sum and hashing
const subArrZeroSumHash = (arr) => {
    let prefixSum = 0;
    let maxLen = 0;
    let hashMap = new Map();
    // to handle at sum 0
    hashMap.set(0, -1);

    for(let i=0; i<arr.length; i++){
        prefixSum += arr[i];

        if(hashMap.has(prefixSum)){
            let prevIndex = hashMap.get(prefixSum);
            let index = i - prevIndex
            maxLen = Math.max(maxLen, index);
        } else {
            hashMap.set(prefixSum, i)
        }
    }
    return maxLen;
}

const arr = [15, -2, 2, -8, 1, 7, 10, 23]
console.log('Largest SubArray zero sum', subarrayZeroSumBF(arr));
console.log('Largest SubArray Zero sum using prefix-sum and hash', subArrZeroSumHash(arr));

// 2. Longest Consecutive Sequence
// Brute force method
const longestConsSqBT = (arr) => {
    const sortedArr = arr.sort(); // [0, 0, 1, 2, 3, 4, 5, 6, 7, 8]
    let count = 0;
    let len = 0;

    for(let i = 0; i < sortedArr.length; i++){
        if(sortedArr[i] === sortedArr[i- 1])
            continue;

        if(sortedArr[i] === sortedArr[i-1] + 1){
            count++;
        } else {
            count = 1;
        }
        len = Math.max(len, count)
    }
    return len;
}

const longestConsSqOpt = (arr) => {

}
const cs =  [0,3,7,2,5,8,4,6,0,1] // output: 9
console.log('Longest consecutive Sequence', longestConsSqBT(cs));
// Using hashing 
const longestConsecutiveSequence = (arr) => {
    const numSet = new Set(arr);
    let longestSteak = 0;
    for(let num of numSet){
        if(num!== numSet.has(num -1)){
            let currentNum = num;
            let currentStreak = 1;
            while(numSet.has(currentNum + 1)){
                currentNum += 1;
                currentStreak += 1;
            }
            longestSteak = Math.max(longestSteak, currentStreak);
        }
    return longestSteak;
    }
}
console.log('Longest Consecutive Sequence using Hashing', longestConsecutiveSequence(cs));
// 3. subarray sum equals k
// Brute force method 
const subArraySumBF = (arr, k) => {
    let n = arr.length;
    let count = 0;
    for(let i = 0; i < n; i++){
        let curSum = 0;
        for(let j = i; j < n; j++){
            curSum += arr[j]; 
            if(curSum === k){
                count++;
            }   
        }
    }
    return count;
}
console.log('Subarray sum equals k', subArraySumBF([1,1,1], 2));

// hash method
const subArraySumHash = (arr, k) => {
    let prefixSum = 0;
    let count = 0;
    let hashMap = new Map();
    hashMap.set(0, 1); // to handle sum = k at starting index
    for(let i=0; i < arr.length; i++){
        prefixSum += arr[i];
        let complement = prefixSum - k;
        if(hashMap.has(complement)){
            count += hashMap.get(complement);
        }
        if(hashMap.has(prefixSum)){
            hashMap.set(prefixSum, hashMap.get(prefixSum) + 1);
        } else {
            hashMap.set(prefixSum, 1);
        }
    }
    return count;
}
console.log('Subarray sum equals k using Hashing', subArraySumHash([1,1,1], 2) );
// 4. Anagram string
// Brute force method
const anagramStringBF = (s, t) => {
    let n1 = s.length;
    let n2 = t.length;
    if(n1 !== n2) return false;

    let arrS = s.split('').sort().join('');
    let arrT = t.split('').sort().join('');

    return arrS === arrT;
}
console.log('Anagram String Brute Force', anagramStringBF('anagram', 'nagaram'));
// Hash method
const anagramStringHash = (s, t) => {
    let n1 = s.length;
    let n2 = t.length;
    if(n1 !== n2) return false; 
    let hashMap = new Map();
    for(let char of s){
        hashMap.set(char, (hashMap.get(char) || 0) + 1);
    }
    for(let char of t){
        if(!hashMap.has(char)) return false;
        hashMap.set(char, hashMap.get(char) - 1);
        if(hashMap.get(char) === 0){
            hashMap.delete(char);
        }
    }
    return hashMap.size === 0;
}
console.log('Anagram String using Hashing', anagramStringHash('anagram', 'nagaram'));
// using normal replace method
const anagramStringReplace = (s, t) => {
    const clean = (s) => s.replace(/[^a-z0-9]/gi, '').toLowerCase().split('').sort().join('');
     return clean(str1) === clean(str2);
}
console.log('Anagram String using replace method', anagramStringReplace('anagram', 'nagaram'));
// 5. Valid sudokuignm
// 6. max points on a line
// 7. longest substring without repeating characters
// 8. minimum window substring
// 9. palindrome pairs
// 10. set Matrix zeroes
// 11. find pairs in array whose sums already exist in array