const findEvenNumbers = (arr) => {
   let evenNumbers = []
   for (let i of arr) {
      if (i % 2 === 0) {
         evenNumbers.push(i)
      }

   }
   return evenNumbers
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));