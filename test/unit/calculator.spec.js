const expect = require('chai').expect;
const Calculator = require('../../src/js/lib/Calculator');
//const Mortgage = require('./lib/Calculator');
// /Users/eduardo_degala/project/ops200-prove-it-works/src/js/lib/Calculator.js

describe('Calculator', () => {
  let calculator = null;

  beforeEach(() => {
    calculator = new Calculator();
  });

//TEST#1, addition (+)
  it('should have an add function', () => {
    expect(calculator.add).to.exist;
  });
  it('should add 2 + 2 together correctly', () => {
    expect(calculator.add(2, 2)).to.equal(4);
  });
//END STEP3
//adds two failing unit tests, "add function exists" & "behaves/works 2+2"
//next step, add package.json but already exists "test": "npm run build && mocha test/**/*.spec.js --exit"

//TEST#2, subtraction (-)
  it('should have a subtract function', () => {
    expect(calculator.subtract).to.exist;
  });
  it('should subtract 10 - 5 correctly', () => {
    expect(calculator.subtract(10, 5)).to.equal(5);
  });
  
//TEST#3, multiplication (*)
  it('should have a multiply function', () => {
    expect(calculator.multiply).to.exist;
  });
  it('should multiply 6 * 6 correctly', () => {
    expect(calculator.multiply(6, 6)).to.equal(36);
  });

//TEST#3, division (/)
  it('should have a divide function', () => {
    expect(calculator.divide).to.exist;
  });
  it('should divide 10 / 2 correctly', () => {
    expect(calculator.divide(10, 2)).to.equal(5);
  });

}); 










/*PREPOP FROM CLONE
import { expect } from "chai";
import Calculator from "../../src/js/Calculator.js";

describe("Calculator", () => {
  it("should have an add function", () => {
    expect(Calculator.add).to.exist;
  });

  it("should add 2 + 2 together correctly", () => {
    expect(Calculator.add(2, 2)).to.equal(4);
  });
});
*/
