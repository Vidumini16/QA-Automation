# QA Automation Assignment

## Overview

This repository contains an end-to-end automation test suite built with Playwright for the SauceDemo web application (`https://www.saucedemo.com/`). The suite verifies critical user journeys, including login functionality, product purchase flows, cart interactions, and checkout validations.

# Technology Stack

* Automation Framework: Playwright
* Programming Language: JavaScript
* Test Runner: Playwright Test
* Browser: Google Chrome
* Design Pattern: Page Object Model (POM)
* CI/CD: GitHub Actions


## Project Structure

QA-Automation-Assignment
│
├── pages
├── tests
├── test-data
├── utils
├── .github
├── playwright.config.js
├── package.json
└── README.md

 `tests/`
  `sanity.spec.js` - A basic sanity test that validates the SauceDemo homepage.
  `login.spec.js` - Login flow test cases covering successful login, logout, invalid credential handling, and missing-field validations.
  `purchase.spec.js` - Purchase flow test cases covering item selection, cart badge verification, checkout summary, validation errors, and empty cart behavior.

`pages/` - Page object modules encapsulating UI actions and assertions.
  `LoginPage.js`
  `ProductsPage.js`
  `CartPage.js`
  `CheckoutPage.js`

 `test-data/` - Test data used by the suite.
  `users.js` - User credentials.
  `checkoutData.js` - Customer checkout details.

 `playwright.config.js` - Playwright configuration for running tests across Chromium, Firefox, and WebKit.

`package.json` - Project dependencies and test script.

`BUG_REPORT.md` - Bug report notes for SauceDemo exploratory testing.

# Prerequisites

Before running this project, install:

* Node.js (version 18 or above)
* npm
* Git

## Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers (required for running tests):

```bash
npx playwright install


## Running Tests

Run the full Playwright test suite:

```bash
npm test


Or run Playwright directly:

```bash
npx playwright test




## Reporting

* The Playwright HTML report is generated in `playwright-report/` after a test run.
* Test result artifacts are stored in `test-results/`.

## Notes

* The suite uses the Page Object Model for better maintainability and readability.
* The tests target the live SauceDemo site and assert functional behavior against expected outcomes.
* Use the `playwright.config.js` file to update browser settings, retries, and test runner configuration.
