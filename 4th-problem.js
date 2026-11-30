// const arr = [1, 1, 1, 2, 3, 4, 4, 4 ,5 ,5 , 6, 6, 7];
// console.log(arr)

// var removeDuplicates = function(nums) {
//         let i = 0;

        
//         for(let j = 1; j < nums.length; j++){
//             if(nums[i] !== nums[j]){
//                     i++
//                 nums[i] = nums[j]
//             }
//         }
//         return i + 1

// };

//  const result = removeDuplicates(arr)
 
//   console.log(result)






const array = [1,1,2,3,3,4,5,6,5,6,6];

        function duplicate(arr){
            let j = 0
            
            for(let i = 1; i < arr.length; i++){
                    if(arr[i] !== arr[j]){
                        j++
                        arr[j] = arr[i]
                    }
        }
            return j + 1
    
    }

    const result = duplicate(array)
        console.log(result)


















  






 
