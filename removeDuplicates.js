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