//SRC JS LIB APP.JSX

//COPYPASTE FROM LESSON
import React, { Component } from 'react';
//const Mortgage = require('../../src/lib/Mortgage'); ERROR
const Mortgage = require('../../src/js/lib/Mortgage');
//const Mortgage = require('./lib/Mortgage'); diff variation
// /Users/eduardo_degala/project/ops200-prove-it-works/src/js/lib/Mortgage.js

export default class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            principal: 0,
            interestRate: 0,
            loanTerm: 0,
            period: 12,
            monthlyPayment: 0
        };
        this.handleChange = this.handleChange.bind(this);
        this.calculateMonthlyPayment = this.calculateMonthlyPayment.bind(this)
    }

    handleChange(event) {
        switch (event.target.name) {
            case 'principal':
                this.setState({ principal: Number(event.target.value) })
                break;
            case 'loanTerm':
                this.setState({ loanTerm: Number(event.target.value) })
                break;
            case 'period':
                this.setState({ period: Number(event.target.value) })
                break;
            case 'interestRate':
                this.setState({ interestRate: Number(event.target.value) })
                break;
            default:
                break;
        }
    }

    calculateMonthlyPayment() {
        let mortgage = new Mortgage(
            this.state.principal,
            this.state.interestRate,
            this.state.loanTerm,
            this.state.period)
        let monthlyPayment = mortgage.monthlyPayment()
        let monthly = document.getElementById('output')
        monthly.innerText = "$" + monthlyPayment
    }

    render() {
        return (
            <div className='App'>
                <h1> Mortgage Calculator  </h1>
                <input onChange={this.handleChange} name='principal' />
                <input onChange={this.handleChange} name='interestRate' />
                <input onChange={this.handleChange} name='loanTerm' />
                <select onChange={this.handleChange} name='period'>
                    <option value='12'>Monthly</option>
                    <option value='4'>Quarterly</option>
                </select>
                <button onClick={this.calculateMonthlyPayment} id='calculate' >Calculate</button>
                <p id='output'></p>
            </div>
        );
    }
}

/*NPM LIST

npm list
prove-it-works@0.1.0 /Users/eduardo_degala/project/ops200-prove-it-works
├── babel-loader@7.1.2
├── babel-preset-airbnb@1.1.1
├── babel-register@6.26.0
├── babel@6.23.0
├── chai@4.3.4
├── cross-spawn@5.1.0
├── eslint-config-airbnb@12.0.0
├── eslint-config-loopback@4.0.0
├── eslint-plugin-import@1.16.0
├── eslint-plugin-jsx-a11y@2.2.3
├── eslint-plugin-lodash-fp@2.1.3
├── eslint-plugin-react@6.10.3
├── eslint@3.19.0
├── esm@3.2.25
├── express@4.16.2
├── file-loader@0.11.2
├── lodash-webpack-plugin@0.10.7
├── lodash@4.17.21
├── mocha@9.1.3
├── morgan@1.9.0
├── nightmare@3.0.2
├── playwright@1.55.0
├── prop-types@15.6.0
├── react-addons-test-utils@15.6.2
├── react-dom@15.6.2
├── react@15.6.2
├── serve-favicon@2.4.5
├── url-loader@0.5.9
└── webpack@3.8.1



PREPOP FROM CLONE
import React, { Component } from "react";
import Mortgage from "./lib/Mortgage.js";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      principal: 0,
      interestRate: 0,
      loanTerm: 0,
      period: 12,
      monthlyPayment: 0,
    };
    this.handleChange = this.handleChange.bind(this);
    this.calculateMonthlyPayment = this.calculateMonthlyPayment.bind(this);
  }

  handleChange(event) {
    switch (event.target.name) {
      case "principal":
        this.setState({ principal: Number(event.target.value) });
        break;
      case "loanTerm":
        this.setState({ loanTerm: Number(event.target.value) });
        break;
      case "period":
        this.setState({ period: Number(event.target.value) });
        break;
      case "interestRate":
        this.setState({ interestRate: Number(event.target.value) });
        break;
      default:
        break;
    }
  }

  calculateMonthlyPayment() {
    let mortgage = new Mortgage(
      this.state.principal,
      this.state.interestRate,
      this.state.loanTerm,
      this.state.period
    );
    let monthlyPayment = mortgage.monthlyPayment();
    let monthly = document.getElementById("output");
    monthly.innerText = "$" + monthlyPayment;
  }

  render() {
    return (
      <div className="App">
        <h1> Mortgage Calculator </h1>
        <input onChange={this.handleChange} name="principal" />
        <input onChange={this.handleChange} name="interestRate" />
        <input onChange={this.handleChange} name="loanTerm" />
        <select onChange={this.handleChange} name="period">
          <option value="12">Monthly</option>
          <option value="4">Quarterly</option>
        </select>
        <button onClick={this.calculateMonthlyPayment} id="calculate">
          Calculate
        </button>
        <p id="output"></p>
      </div>
    );
  }
}
*/