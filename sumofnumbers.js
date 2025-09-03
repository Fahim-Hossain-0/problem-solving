const sumofnumbers = (arr) => {
   let num = 0
   for (let i of arr) {
      num += i
   }
   return num
}
console.log(sumofnumbers([1, 2, 3, 4]));