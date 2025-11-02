// 1 reverse string
// function reverseString(str){
//     return str.split('').reverse().join('');
// }
// console.log(reverseString('hello'));

// 2 check for palindrome
// function isPalindrome(str){
//     const reversed = str.split('').reverse().join('');
//     return str === reversed;
// }
// console.log(isPalindrome('level'));

// 3 factorial of a number
// function factorial(n){
//     if (n === 0) return 1;
//     return n * factorial(n-1);
// }
// console.log(factorial(5));

// 4 fibonacci sequence
// function fibonacci(n){
//     const seq=[0,1];
//     for (let i=2;i<n;i++) seq.push(seq[i-1]+seq[i-2]);
//     return seq;
// }
// console.log(fibonacci(10));

// 5 find max in array
// const arr=[1,2,3,4,5];
// console.log(Math.max(...arr));
// 6 find min in array
// console.log(Math.min(...arr));
// 7 sum of array element
// console.log(arr.reduce((a,b)=> a+b,0));

// 8 Remove duplicate from array
// const arr = [1,1,2,2,3,3,4,5,4,7,7]
// const unique = [...new Set(arr)];
// console.log(unique);

// 9 flatten nested array
// const nested = [1,[2,3],[4,[5]]];
// console.log(nested.flat(2));

// 10 find missing number
// function findMissingNumber(arr){
//     const n = arr.length + 1;
//     const sumExpected = n*(n+1)/2;
//     const sumActual = arr.reduce((a,b)=> a+b,0);
//     return sumExpected - sumActual;
// }
// console.log(findMissingNumber([1,2,3,4,6]));




