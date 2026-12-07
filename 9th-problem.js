console.log("Java Script Problem ")


const arr = [ 12, 20, 1, 6 ]

var filter = function(arr, fn) {

        let filteredArr = [];

    for(    let i = 0; i < arr; i++){
        if(fn(arr[i], i)){
            filteredArr.push(arr[i])
        }
    }

    return filteredArr;
    
};


