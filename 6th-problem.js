// const arr = [9, 8, 9];

// var plusOne = function (digits) {
//   let last = digits.length - 1;

//   while (last >= 0) {
//     if (digits[last] < 9) {
//       digits[last] += 1;
//       return digits;
//     } else {
//       digits[last] = 0;
//       last--;
//     }
//   }

//   digits.unshift(1);
//   return digits;
// };
// const res = plusOne(arr);

// console.log(arr);







const array = [2, 4, 5];

function plus(arr) {
  let lst = arr.length - 1;

    while(lst >= 0){
        
        if(arr[lst] < 9){
            arr[lst] += 1;
            return arr;
        }else{
            arr[lst] = 0
            lst--
        }
    }
    arr.unshift(1);
    return arr
}

const result = plus(array);

console.log(array)
