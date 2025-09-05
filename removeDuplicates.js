const removeDuplicates = (arr) => {
 
   let newArr = []
   for (let i of arr) {
      if (!newArr.includes(i)) {
         newArr.push(i)
      }
   }
   return newArr

}
console.log(removeDuplicates([1,2,2,3,4,4,5]));