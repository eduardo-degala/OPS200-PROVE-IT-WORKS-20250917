//SRC JS LIB CALCULATOR.JS

//module.exports = class Calculator { //combine all methods in one class and export ONCE at end
class Calculator {
  add(x, y) {
    return x + y;
  }
//}
//STEP3, red-green-refactor, regression testing
//next add, subtract multiply divide functions
//add to test/unit/calculator.spec.js & src/js /lib/Calculator.js

//module.exports = class Calculator {
  subtract(x, y) {
    return x - y;
  }
//}

//module.exports = class Calculator {
  multiply(x, y) {
    return x * y;
  }
//}

//module.exports = class Calculator {
  divide(x, y) {
    if (y===0) throw new Error("Cannot divide by zero"); //reqd & add on
    return x / y;
  }
}

module.exports = Calculator; //change from given template PG33








/*
module.exports = function Calculator() {
  this.add = function(x, y) {
    return x + y;
  }
};
//STEP3, next for npm test (should pass after this implementation)
//pass2, behaves/works

module.exports = function Calculator() {
    this.add = function() {

    }
};
//STEP3, lib folder with Calculator.js exists already
//build calculator, npm tests pass1 "add function"

//PREPOP FROM CLONE
export default class Calculator {
  static add(a, b) {
    return a + b;
  }
}
  */
