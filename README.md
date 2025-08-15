# E-commerce Testing Automation

This is an automation testing project for e-commerce websites, specifically built for PrestaShop demo sites. 

The project covers the main user flows you'd expect on any shopping site - creating accounts, logging in, and making purchases. Some tests are designed to fail on purpose to test validation systems.

## What this does

Tests the main shopping website functions:
- Creating new user accounts
- Logging in and out 
- Adding products to cart
- Going through checkout
- Testing error handling

## How to use

First time setup:
```
npm install
```

Run all tests:
```
npm test
```

Run with browser visible:
```
npm run open
```

Run specific tests:
```
npx cypress run --spec "cypress/e2e/multi-portal-testing.cy.js"
```

## Project structure

- cypress/e2e/ - All the test files
- cypress/support/page-objects/ - Page interaction code
- cypress/fixtures/ - Test data like usernames and addresses
- cypress.config.js - Main configuration
- package.json - Dependencies and scripts

## Test types

Registration tests - Test creating new accounts
Login tests - Test signing in and out
Purchase tests - Test shopping and checkout
Multi-portal tests - Test different PrestaShop websites
Realistic tests - Mix of passing and failing tests

## What you get

After running tests you'll see:
- Test results in your terminal
- Screenshots in cypress/screenshots/
- Videos in cypress/videos/
- HTML reports in cypress/reports/

## Important notes

Some tests are supposed to fail. This is normal and shows that:
- Form validation is working
- Security controls are active
- Error messages display correctly
- Invalid data gets rejected properly

## Requirements

- Node.js version 14 or higher
- Internet connection to reach demo sites
- Modern web browser

## If something goes wrong

Check these:
- Is Node.js installed? Run: node --version
- Are packages installed? Run: npm install
- Is Cypress working? Run: npx cypress verify
- Check your internet connection

## Files you need

All the important files are included:
- Test files in cypress/e2e/
- Page objects for clean code organization
- Configuration files
- Test data and examples

This project shows realistic testing where both passing and failing tests are expected outcomes.
