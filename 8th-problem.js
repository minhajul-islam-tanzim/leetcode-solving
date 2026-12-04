const init = 10;
var createCounter = function (init) {
  let count = init;

  return {
    increment: function () {
      count++;
      return count;
    },

    decrement: function () {
      count--;
      return count;
    },

    reset: function () {

        count = init;
        return count


    },
  };
};

const counter = createCounter(10);
console.log(counter.increment())
console.log(counter.increment())
console.log(counter.decrement())
    