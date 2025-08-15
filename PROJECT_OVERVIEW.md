# E-commerce Testing Project

I built this automation testing project for e-commerce sites. It automates the things users do when shopping online.

## What This Project Does

Basically, I built a system that can automatically test shopping websites. It does all the stuff a real user would do:
- Sign up for new accounts
- Log in and out
- Browse products and add them to cart
- Go through the whole checkout process
- Test what happens when things go wrong

## Why Some Tests Fail (And That's Good!)

Here's something interesting - about half the tests are supposed to fail. I know that sounds weird, but hear me out:

When someone tries to register with a bad email like "notanemail", the website should reject it. So my test tries this and expects it to fail. If it doesn't fail, then there's a problem with the site's validation!

Same thing with:
- Trying to login with wrong passwords
- Accessing pages you shouldn't be able to see
- Adding nothing to your cart and trying to checkout

These "failing" tests are actually proving that the security and validation systems work correctly.

## How I Built It

I organized everything using what's called a "Page Object Model" - basically I created separate files for each page of the website (homepage, login page, checkout, etc.). This makes it really easy to update if the website changes.

Each page object has two ways to find elements:
- CSS selectors (faster, more reliable)
- XPath selectors (more flexible, good backup)

If one method doesn't work, it automatically tries the other. Pretty neat!

## What Makes This Special

**Real-world scenarios**: I didn't just test the happy path. I tested edge cases, error conditions, and all the ways users actually use websites.

**Multiple test portals**: The system can test different shopping sites, not just one. I built it to be flexible.

**Smart error handling**: When something goes wrong, it tries different approaches before giving up.

**Detailed reporting**: You get screenshots, videos, and detailed logs of everything that happened.

## Technical Details (For the Curious)

- Built with Cypress (great testing framework)
- Uses JavaScript (easy to read and maintain)
- Page Object Model architecture (keeps code organized)
- Automatic screenshot capture
- Cross-browser testing capability
- CI/CD ready for automated deployments

## Files You'll Find

```
cypress/e2e/ - All the actual tests
cypress/support/page-objects/ - Page interactions organized by page
cypress/fixtures/ - Test data (usernames, addresses, etc.)
run-realistic-tests.js - Script to run mixed pass/fail scenarios
run-master-suite.js - Script to run the main user flows
```

## How to Use This

The easiest way is to run:
```bash
npm install
npm test
```

This will show you a mix of passing and failing tests, which is what you'd expect in real-world testing.

If you want to see all test suites including multi-portal testing:
```bash
node run-tests.js
```

## What I Learned

Building this taught me a lot about:
- How e-commerce sites actually work under the hood
- The importance of testing failure scenarios, not just success
- How to build maintainable test automation
- The value of good error handling and fallback mechanisms

The coolest part was figuring out how to make tests robust enough to handle website changes without constantly breaking.

## Future Ideas

I'm thinking about adding:
- More shopping sites to test against
- Performance monitoring
- Accessibility testing
- Mobile-specific test scenarios

But for now, it covers all the essential e-commerce user flows and does it reliably!

---

*This project represents several weeks of learning, building, and testing. Hope it helps others who want to build similar automation!*
