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