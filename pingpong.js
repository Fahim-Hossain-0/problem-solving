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
