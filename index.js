1.
const reverseString = (str) => {
   return str.split('').reverse().join('');
}
//  console.log(reverseString('hello'));


2.
const countVowels = (str) => {
   const vowels = 'aeiouAEIOU';
   let count = 0;
   for (let i of str) {
      if (vowels.includes(i)) {
         count++
      }
   }
   return count;
}
// console.log(countVowels('programming'));


3.
const isPalindrome = (str) => {
   const reversedStr = str.split('').reverse().join('');
   if (str === reversedStr) {
      return true;
   }
   return false;
}

// console.log(isPalindrome("madam"));
// console.log(isPalindrome("hello"));
// console.log(isPalindrome("racecar"));


4.
const findLargestNumber = (arr) => {
   return Math.max(...arr);
}
// console.log(findLargestNumber([5,1,9,3]));


5.
const removeDuplicates = (arr) => {
   //   let num = 0
   let newArr = []
   for (let i of arr) {
      if (!newArr.includes(i)) {
         newArr.push(i)
         // num++

      }
   }
   return newArr

}
// console.log(removeDuplicates([1,2,2,3,4,4,5]));

6.
const sumofnumbers = (arr) => {
   let num = 0
   for (let i of arr) {
      num += i
   }
   return num
}
// console.log(sumofnumbers([1, 2, 3, 4]));
7.
const findEvenNumbers = (arr) => {
   let evenNumbers = []
   for (let i of arr) {
      if (i % 2 === 0) {
         evenNumbers.push(i)
      }

   }
   return evenNumbers
}
// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));
8.
const capitalizeWords = (str) => {
   return str
      .split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
};

// Example
console.log(capitalizeWords("hello world"));
console.log(capitalizeWords('hello world'));

9.
const factiorial = (num) => {
   if (num < 0) {
      return "Invalid input";
   }
   let result = 1;
   for (let i = 1; i <= num; i++) {
      result *= i;
   }
   return result;



}
// console.log(factiorial(5));

10.
const pingpong = (nums) => {
   let results = [];

   for (let i = 0; i < nums.length; i++) {
      let num = nums[i];

      if (num % 3 === 0 && num % 5 === 0) {
         results.push("PingPong");
      } else if (num % 3 === 0) {
         results.push("Ping");
      } else if (num % 5 === 0) {
         results.push("Pong");
      } else {
         results.push(num);
      }
   }

   return results;
};

// Call with an array
// console.log(pingpong([12, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,17]));
// 