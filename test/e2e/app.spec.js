//TEST E2E APP.SPEC.JS (E2E aka end-to-end)
//spins up Express app to serve React content (09-14), NightmareJS open Express app w/invisible browser before each test (27-29)

const express = require('express');
const expect = require('chai').expect;
const path = require('path');
const Nightmare = require('nightmare');

const app = express();

app.use(express.static(path.join(__dirname, '../../public')));
app.use(express.static(path.join(__dirname, '../../dist')));

const url = 'http://localhost:8888';

const nightmare = new Nightmare();

//END TO END TESTS
describe('End to End Tests', () => {
    let httpServer = null;
    let pageObject = null;

    before((done) => {
        httpServer = app.listen(8888);
        done();
    });

    beforeEach(() => {
        pageObject = nightmare.goto(url);
    });

    after((done) => {
        httpServer.close();
        done();
    });

//this is where your code is going to go PG36
it('should contain a <h1> element for the page title', () => { 
    return pageObject
        .evaluate(() => document.querySelector('h1').innerText)
        .then(headerText => {
        expect(headerText).to.not.be.null;
        expect(headerText).to.equal('Mortgage Calculator');
        });
    });

    //next, PG38 pasted after app.jsx paste
it('should correctly calculate mortgage', () =>
    pageObject
        .wait()
        .type('input[name=principal]', 300000)
        .type('input[name=interestRate]', 3.75)
        .type('input[name=loanTerm]', 30)
        .select('select[name=period]', 12)
        .click('button#calculate')
        .wait('#output')
        .evaluate(() => document.querySelector('#output').innerText)
        .then((outputText) => {
        expect(outputText).to.equal('$1389.35');
        })
  )     .timeout(6500);


//MORTGAGE TESTS "mocha test/e2e/app.spec.js"
//Next section, pasted APP.JSX portion, now create matching tests
describe('Mortgage Calculator End-to-End Test', function () {
  this.timeout('10s');                          //allow enough time for browser interaction

  let nightmare = null;

  beforeEach(() => {
    nightmare = new Nightmare({ show: true }); // Set show: false to hide UI
  });

  it('should correctly calculate monthly mortgage payment', () => {
    return nightmare
      .goto('http://localhost:8888')            //npm start local host 3000 WRONG, correct to 8888 for nightmare server
      .type('input[name=principal]', '100000')  //same inputs from test/unit/mortgage.spec.js
      .type('input[name=interestRate]', '5')
      .type('input[name=loanTerm]', '30')
      .select('select[name=period]', '12')      //monthly, option
      .click('button#calculate')                //submit buttong to calculate
      .wait('#output')                          // Wait for the result
      .evaluate(() => document.querySelector('#output').innerText)
      .then((output) => {
        expect(output).to.equal('$536.82');     //OR, only 536.82 as "Number" was prefixed on app.jsx
      });
  });

  afterEach(() => {
    nightmare.end(); // Clean up
  });
});

//ADDL CALC MORT TEST, from PG38
describe('Mortgage Calculator End-to-End Test', function () {
  this.timeout('10s');                          //allow enough time for browser interaction

  let nightmare = null;

  beforeEach(() => {
    nightmare = new Nightmare({ show: true }); // Set show: false to hide UI
  });




it('should correctly calculate mortgage', () =>
pageObject
.wait()
.type('input[name=principal]', 300000)
.type('input[name=interestRate]', 3.75)
.type('input[name=loanTerm]', 30)
.select('select[name=period]', 12)
.click('button#calculate')
.wait('#output')
.evaluate(() => document.querySelector('#output').innerText)
.then((outputText) => {
    expect(outputText).to.equal('$1389.35');
})
).timeout(6500);


  afterEach(() => {
    nightmare.end(); // Clean up
  });
});







})//END E2E TESTS





/* 
NPM TEST, PASS 20250917

> prove-it-works@0.1.0 build
> webpack

Hash: cb9caaff5d9f727b1896
Version: webpack 3.8.1
Time: 470ms
    Asset    Size  Chunks                    Chunk Names
bundle.js  737 kB       0  [emitted]  [big]  javascript
  [82] ./js/index.jsx 410 bytes {0} [built]
 [184] ./js/app.jsx 6.72 kB {0} [built]
 [185] ./js/lib/Mortgage.js 2.48 kB {0} [built]
    + 183 hidden modules


  End to End Tests
    ✔ should contain a <h1> element for the page title (702ms)
    ✔ should correctly calculate mortgage (1663ms)
    Mortgage Calculator End-to-End Test
      ✔ should correctly calculate monthly mortgage payment (1714ms)
    Mortgage Calculator End-to-End Test
      ✔ should correctly calculate mortgage (2030ms)

  Calculator
    ✔ should have an add function
    ✔ should add 2 + 2 together correctly
    ✔ should have a subtract function
    ✔ should subtract 10 - 5 correctly
    ✔ should have a multiply function
    ✔ should multiply 6 * 6 correctly
    ✔ should have a divide function
    ✔ should divide 10 / 2 correctly

  Mortgage Calculator
    ✔ should create a mortgage from the correct constructor parameters
    ✔ should have a monthlyPayment method
    ✔ should be limited to two decimal places with monthlyPayment.toFixed(2)
    ✔ should calculate a correct monthly amount


  16 passing (6s)






PREPOP FROM CLONE
import express from "express";
import { expect } from "chai";
import path from "path";
import { chromium } from "playwright";

const app = express();
app.use(express.static(path.join(path.resolve(), "../../dist")));
app.use(express.static(path.join(path.resolve(), "../../public")));
const url = "http://localhost:3000";

describe("End to End Tests", () => {
  let httpServer = null;
  let browser = null;
  let page = null;

  before(async () => {
    httpServer = app.listen(8888);
    browser = await chromium.launch();
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto(url);
  });

  after(async () => {
    await browser.close();
    httpServer.close();
  });

  // This is where your code is going to go
  it("should contain a <h1> element for the page title", async () => {
    await page.waitForSelector("h1", { timeout: 2000 });
    const header = await page.locator("h1").textContent();
    expect(header).to.not.be.null;
    expect(header.trim()).to.equal("Mortgage Calculator");
  });

  it("should contain a <button> element called Calculate", async () => {
    await page.waitForSelector("button#calculate", { timeout: 2000 });
    const button = await page.locator("button#calculate").textContent();
    expect(button).to.not.be.null;
    expect(button.trim()).to.equal("Calculate");
  });

  it("should contain a <select> element with options 'Monthly' and 'Quarterly'.", async () => {
    await page.waitForSelector("select[name=period]", { timeout: 2000 });
    const options = await page
      .locator("select[name=period] option")
      .allTextContents();
    expect(options).to.include.members(["Monthly", "Quarterly"]);
  });

  it("should correctly calculate mortgage", async () => {
    await page.fill("input[name=principal]", "300000");
    await page.fill("input[name=interestRate]", "3.75");
    await page.fill("input[name=loanTerm]", "30");
    await page.selectOption("select[name=period]", "12");
    await page.click("button#calculate");
    await page.waitForSelector("#output", { timeout: 4000 });
    const outputText = await page.locator("#output").textContent();
    expect(outputText.trim()).to.equal("$1389.35");
  }).timeout(6500);
});
*/