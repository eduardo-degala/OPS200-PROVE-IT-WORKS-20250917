//SRC JS LIB MORTGAGE.JS

module.exports = class Mortgage {
    constructor(principal, interest, term, period) {
        this.principal = principal;
        this.interest = interest;
        this.term = term;
        this.period = period;
    }

    monthlyPayment() {
        const monthlyInterestRate = (this.interest / 100) / this.period
        const numberOfPayments = this.term * this.period
        const compoundedInterestRate = Math.pow((1 + monthlyInterestRate), numberOfPayments)
        const interestQuotient = (monthlyInterestRate * compoundedInterestRate) / ( (Math.pow((1 + monthlyInterestRate), numberOfPayments)) - 1)
        const monthlyPayment = this.principal * interestQuotient
        return monthlyPayment.toFixed(2)
    }
    }
//STEP4, build mortgage calculator constructor function, own module
//write 4 accompanying unit tests
//create test/unit/mortage.spec.js (already exists from prepop clone)




/* PREPOP FROM CLONE
export default class Mortgage {
  constructor(principal, interest, term, period) {
    this.principal = principal;
    this.interest = interest;
    this.term = term;
    this.period = period;
  }

  monthlyPayment() {
    const monthlyInterestRate = this.interest / 100 / this.period;
    const numberOfPayments = this.term * this.period;
    const compoundedInterestRate = Math.pow(
      1 + monthlyInterestRate,
      numberOfPayments
    );
    const interestQuotient =
      (monthlyInterestRate * compoundedInterestRate) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    const monthlyPayment = this.principal * interestQuotient;
    return monthlyPayment.toFixed(2);
  }
}
  */
