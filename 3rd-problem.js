//    Main Problem in LeetCode >>>>>>


// const num = 10;


//     function createCounter(n){
//         return function(){
//             return n++ 
//         }
//     }


//     const counter = createCounter(num)

//     console.log(counter())
//     console.log(counter())




// For practice >>>>>>


let num = 100 ;
// const name = "Tanzim";
const age = 12;


    const fun = function(n, ag){
            console.log(ag)

        return function(nam){

            // console.log(nam)
            console.log(ag)
            return n++

        }
    }

    const result = fun(num, age)

        console.log(result())
        console.log(result())
        console.log(result())




