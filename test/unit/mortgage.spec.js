//TEST UNIT MORTGAGE.SPEC.JS

const expect = require('chai').expect;
const Mortgage = require('../../src/js/lib/Mortgage');
//const Mortgage = require('./lib/Mortgage');
// /Users/eduardo_degala/project/ops200-prove-it-works/src/js/lib/Mortgage.js
describe('Mortgage Calculator', () => {
//STEP4, const expect & const Mortgage, task write 4 unit tests
  let mortgage;
    //constructor parameters from Mortgage.js
    const principal = 100000  //$100K
    const interest = 5        //5% ANNL INT
    const term = 30           //30 YRS
    const period = 12         //12 MO PMTS, dropdown is monthly or quarterly
    const payment = "536.82"  //CALC'D

  beforeEach(() => {
    mortgage = new Mortgage(principal, interest, term, period);   //iaw with declaration & Mortage.js
  });
// #1 UNIT TEST, does it have the parameters?
  it('should create a mortgage from the correct constructor parameters', () => {
    expect(mortgage.principal).to.equal(principal);
    expect(mortgage.interest).to.equal(interest);
    expect(mortgage.term).to.equal(term);
    expect(mortgage.period).to.equal(period);
  });
// #2 UNIT TEST, does it use a function to calculate the payment?
  it('should have a monthlyPayment method', () => {
    expect(mortgage.monthlyPayment).to.be.a("function");        //mortgage instance f/Mortgage & ref src/js lib Mortgage.js
  });
// #3 UNIT TEST, does it have 2 decimals set for currency?
  it('should be limited to two decimal places with monthlyPayment.toFixed(2)', () => {
    expect(mortgage.monthlyPayment()).to.match(/^\d+\.\d{2}$/); //regex /^=start, \d=is digit, +=one or greater than preceding, \.=decimal, \d=digit, {2}=two of preceding token, $/=end
  });
// #4 UNIT TEST, does the forumula calculate the payment right?
  it('should calculate a correct monthly amount', () => {
    expect(mortgage.monthlyPayment()).to.equal(payment);      //to.equal has strict equality w/Chai as string, payment ="string" not =number, or prefix with "Number"
  });





});//END DESCRIBE

/* PREPOP FROM CLONE
import { expect } from "chai";
import Mortgage from "../../src/js/lib/Mortgage.js";

describe("Mortgage Calculator", () => {
  it("should have a monthlyPayment function", () => {
    const mortgage = new Mortgage(200000, 5, 30, 12);
    expect(mortgage.monthlyPayment).to.exist;
  });

  it("should calculate the monthly payment correctly", () => {
    const mortgage = new Mortgage(200000, 5, 30, 12);
    expect(mortgage.monthlyPayment()).to.equal("1073.64");
  });
});
*/
