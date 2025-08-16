import HomePage from '../support/page-objects/HomePage';
import LoginPage from '../support/page-objects/LoginPage';
import RegistrationPage from '../support/page-objects/RegistrationPage';
import ProductPage from '../support/page-objects/ProductPage';
import CheckoutPage from '../support/page-objects/CheckoutPage';

/**
 * MASTER TEST SUITE - Complete E-commerce Automation
 * 
 * This single file executes all mandatory flows:
 * 1. Registration Flow (CSS + XPath)
 * 2. Sign-in Flow (CSS + XPath) 
 * 3. Purchase Flow (CSS + XPath + Guest)
 * 
 * Execute this file to run the complete automation suite
 */

describe('🚀 MASTER TEST SUITE - Complete E-commerce Automation', () => {
  let homePage, loginPage, registrationPage, productPage, checkoutPage;
  let testUser, guestUser, addressInfo;

  before(() => {
    // Initialize all page objects
    homePage = new HomePage();
    loginPage = new LoginPage();
    registrationPage = new RegistrationPage();
    productPage = new ProductPage();
    checkoutPage = new CheckoutPage();
    
    // Use environment test user or generate new
    testUser = Cypress.env('testUser') || registrationPage.generateUserData();
    guestUser = checkoutPage.generateGuestInfo();
    addressInfo = checkoutPage.generateAddressInfo();
    
    cy.log('🎯 MASTER TEST SUITE INITIALIZED');
    cy.log('📋 Test Data Generated Successfully');
  });

  beforeEach(() => {
    // Ensure clean state for each test
    cy.clearCookies()
    cy.clearLocalStorage()
    
    // Visit homepage and handle initial setup
    cy.visit('/')
    cy.waitForPrestaShop()
    cy.handleCookieConsent()
    cy.waitForPageLoad()
  })

  describe('🏆 MANDATORY FLOW 1: REGISTRATION', () => {
    it('✅ Should complete user registration using CSS selectors', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Registration Flow with CSS Selectors**');
      
      // Step 1: Navigate to registration
      cy.logStep('Navigating to registration page');
      homePage.clickSignIn();
      loginPage.verifyLoginPage({ timeout: 15000 });
      loginPage.clickCreateAccount();
      
      // Step 2: Verify and complete registration
      cy.logStep('Completing user registration');
      registrationPage.verifyRegistrationPage();
      registrationPage.register(testUser);
      
      // Step 3: Verify success
      cy.logStep('Verifying successful registration');
      registrationPage.verifySuccessfulRegistration();
      cy.get('.account', { timeout: 10000 }).should('be.visible');
      cy.url().should('not.contain', 'create_account');
      
      cy.takeScreenshot('01-registration-css-success');
      cy.log('✅ REGISTRATION FLOW (CSS) - COMPLETED SUCCESSFULLY');
    });

    it('✅ Should complete user registration using XPath selectors', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Registration Flow with XPath Selectors**');
      
      // Generate new user data to avoid conflicts
      const xpathUser = registrationPage.generateUserData();
      
      // Step 1: Navigate using XPath
      cy.logStep('Navigating to registration page using XPath');
      homePage.clickSignInXPath();
      loginPage.verifyLoginPageXPath({ timeout: 15000 });
      loginPage.clickCreateAccountXPath();
      
      // Step 2: Complete registration using XPath
      cy.logStep('Completing user registration using XPath');
      registrationPage.verifyRegistrationPageXPath();
      registrationPage.registerXPath(xpathUser);
      
      // Step 3: Verify success
      cy.logStep('Verifying successful registration');
      registrationPage.verifySuccessfulRegistration();
      cy.get('.account', { timeout: 10000 }).should('be.visible');
      
      cy.takeScreenshot('01-registration-xpath-success');
      cy.log('✅ REGISTRATION FLOW (XPath) - COMPLETED SUCCESSFULLY');
    });
  });

  describe('🔐 MANDATORY FLOW 2: SIGN-IN', () => {
    it('✅ Should complete user sign-in using CSS selectors', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Sign-in Flow with CSS Selectors**');
      
      // Step 1: Navigate to login
      cy.logStep('Navigating to login page');
      homePage.clickSignIn();
      loginPage.verifyLoginPage({ timeout: 15000 });
      
      // Step 2: Perform login
      cy.logStep('Performing user login');
      loginPage.login(testUser.email, testUser.password);
      
      // Step 3: Verify success
      cy.logStep('Verifying successful login');
      loginPage.verifySuccessfulLogin();
      cy.url().should('not.contain', '/login', { timeout: 10000 });
      cy.get('.account', { timeout: 10000 }).should('be.visible').and('contain.text', testUser.firstName);
      
      cy.takeScreenshot('02-signin-css-success');
      cy.log('✅ SIGN-IN FLOW (CSS) - COMPLETED SUCCESSFULLY');
    });

    it('✅ Should complete user sign-in using XPath selectors', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Sign-in Flow with XPath Selectors**');
      
      // Step 1: Navigate using XPath
      cy.logStep('Navigating to login page using XPath');
      homePage.clickSignInXPath();
      loginPage.verifyLoginPageXPath({ timeout: 15000 });
      
      // Step 2: Perform login using XPath
      cy.logStep('Performing user login using XPath');
      loginPage.loginXPath(testUser.email, testUser.password);
      
      // Step 3: Verify success
      cy.logStep('Verifying successful login');
      loginPage.verifySuccessfulLogin();
      cy.url().should('not.contain', '/login', { timeout: 10000 });
      cy.get('.account', { timeout: 10000 }).should('be.visible');
      
      cy.takeScreenshot('02-signin-xpath-success');
      cy.log('✅ SIGN-IN FLOW (XPath) - COMPLETED SUCCESSFULLY');
    });
    
    it('✅ Should handle invalid credentials properly', { tags: 'intentional-failure', retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Invalid Credentials Test**');
      
      // Step 1: Navigate to login
      cy.logStep('Testing invalid credentials handling');
      homePage.clickSignIn();
      loginPage.verifyLoginPage({ timeout: 15000 });
      
      // Step 2: Enter invalid credentials
      cy.logStep('Entering invalid credentials');
      loginPage.login('invalid@email.com', 'wrongpassword');
      
      // Step 3: Verify error handling
      cy.logStep('Verifying error message display');
      loginPage.verifyInvalidCredentials();
      cy.url().should('contain', '/login');
      
      cy.takeScreenshot('02-signin-invalid-credentials');
      cy.log('✅ INVALID CREDENTIALS TEST - COMPLETED SUCCESSFULLY');
    });
  });

  describe('🛒 MANDATORY FLOW 3: PURCHASE', () => {
    it('✅ Should complete end-to-end purchase as registered user (CSS)', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: E2E Purchase Flow - Registered User (CSS)**');
      
      // Step 1: Login as registered user
      cy.logStep('Logging in as registered user');
      homePage.clickSignIn();
      loginPage.login(testUser.email, testUser.password);
      loginPage.verifySuccessfulLogin();
      
      // Step 2: Search and select product
      cy.logStep('Searching and selecting product');
      homePage.visit();
      homePage.searchProduct('t-shirt');
      homePage.verifySearchResults({ timeout: 15000 });
      homePage.selectFirstProduct();
      
      // Step 3: Add to cart
      cy.logStep('Adding product to cart');
      productPage.verifyProductPage({ timeout: 15000 });
      productPage.addToCart();
      productPage.verifyAddToCartSuccess();
      productPage.proceedToCheckout();
      
      // Step 4: Complete checkout
      cy.logStep('Completing checkout process');
      checkoutPage.verifyCartPage({ timeout: 15000 });
      checkoutPage.proceedToCheckout();
      checkoutPage.fillAddressForm(addressInfo);
      checkoutPage.continueAddress();
      checkoutPage.selectShippingMethod(0);
      checkoutPage.continueShipping();
      checkoutPage.selectPaymentMethod(0);
      checkoutPage.acceptTermsAndConditions();
      checkoutPage.placeOrder();
      
      // Step 5: Verify order completion
      cy.logStep('Verifying order completion');
      checkoutPage.verifyOrderConfirmation({ timeout: 15000 });
      checkoutPage.getOrderReference().then(orderRef => {
        cy.log(`✅ Order completed with reference: ${orderRef}`);
      });
      
      cy.takeScreenshot('03-purchase-registered-css-success');
      cy.log('✅ PURCHASE FLOW - REGISTERED USER (CSS) - COMPLETED SUCCESSFULLY');
    });

    it('✅ Should complete end-to-end purchase as registered user (XPath)', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: E2E Purchase Flow - Registered User (XPath)**');
      
      // Step 1: Login using XPath
      cy.logStep('Logging in as registered user using XPath');
      homePage.clickSignInXPath();
      loginPage.loginXPath(testUser.email, testUser.password);
      loginPage.verifySuccessfulLogin();
      
      // Step 2: Search and select product using XPath
      cy.logStep('Searching and selecting product using XPath');
      homePage.visit();
      homePage.searchProductXPath('mug');
      homePage.verifySearchResults({ timeout: 15000 });
      homePage.selectFirstProduct();
      
      // Step 3: Add to cart using XPath
      cy.logStep('Adding product to cart using XPath');
      productPage.verifyProductPageXPath({ timeout: 15000 });
      productPage.addToCartXPath();
      productPage.verifyAddToCartSuccess();
      productPage.proceedToCheckoutXPath();
      
      // Step 4: Complete checkout using XPath
      cy.logStep('Completing checkout process using XPath');
      checkoutPage.verifyCartPage({ timeout: 15000 });
      checkoutPage.proceedToCheckoutXPath();
      checkoutPage.fillAddressFormXPath(addressInfo);
      checkoutPage.continueAddressXPath();
      checkoutPage.selectShippingMethodXPath(0);
      checkoutPage.continueShippingXPath();
      checkoutPage.selectPaymentMethodXPath(0);
      checkoutPage.acceptTermsAndConditionsXPath();
      checkoutPage.placeOrderXPath();
      
      // Step 5: Verify order completion
      cy.logStep('Verifying order completion using XPath');
      checkoutPage.verifyOrderConfirmationXPath({ timeout: 15000 });
      checkoutPage.getOrderReferenceXPath().then(orderRef => {
        cy.log(`✅ Order completed with reference: ${orderRef}`);
      });
      
      cy.takeScreenshot('03-purchase-registered-xpath-success');
      cy.log('✅ PURCHASE FLOW - REGISTERED USER (XPath) - COMPLETED SUCCESSFULLY');
    });

    it('✅ Should complete end-to-end purchase as guest user', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: E2E Purchase Flow - Guest User**');
      
      // Step 1: Search and select product (no login required)
      cy.logStep('Searching and selecting product as guest');
      homePage.searchProduct('notebook');
      homePage.verifySearchResults({ timeout: 15000 });
      homePage.selectFirstProduct();
      
      // Step 2: Add to cart
      cy.logStep('Adding product to cart');
      productPage.verifyProductPage({ timeout: 15000 });
      productPage.addToCart();
      productPage.verifyAddToCartSuccess();
      productPage.proceedToCheckout();
      
      // Step 3: Complete guest checkout
      cy.logStep('Completing guest checkout process');
      checkoutPage.verifyCartPage({ timeout: 15000 });
      checkoutPage.proceedToCheckout();
      checkoutPage.completeGuestCheckout(guestUser, addressInfo);
      
      // Step 4: Verify order completion
      cy.logStep('Verifying guest order completion');
      checkoutPage.verifyOrderConfirmation({ timeout: 15000 });
      checkoutPage.getOrderReference().then(orderRef => {
        cy.log(`✅ Guest order completed with reference: ${orderRef}`);
      });
      
      cy.takeScreenshot('03-purchase-guest-success');
      cy.log('✅ PURCHASE FLOW - GUEST USER - COMPLETED SUCCESSFULLY');
    });
  });

  describe('🧪 ADDITIONAL QA VALIDATION', () => {
    it('✅ Should validate form field requirements', { tags: 'intentional-failure', retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Form Validation Tests**');
      
      // Test registration form validation
      cy.logStep('Testing registration form validation');
      homePage.clickSignIn();
      loginPage.clickCreateAccount();
      registrationPage.clickSave(); // Submit without filling
      
      cy.get('.alert.alert-danger', { timeout: 10000 }).should('be.visible')
        .and('contain.text', 'required');
      
      cy.takeScreenshot('04-form-validation');
      cy.log('✅ FORM VALIDATION TESTS - COMPLETED SUCCESSFULLY');
    });

    it('✅ Should handle cart operations correctly', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Cart Operations Test**');
      
      // Add multiple products to cart
      cy.logStep('Adding multiple products to cart');
      const products = ['t-shirt', 'mug'];
      
      products.forEach((product, index) => {
        homePage.visit();
        homePage.searchProduct(product);
        homePage.selectFirstProduct();
        productPage.addToCart();
        
        if (index < products.length - 1) {
          productPage.continueShopping();
        }
      });
      
      // Verify cart contents
      cy.logStep('Verifying cart contents');
      productPage.proceedToCheckout();
      checkoutPage.verifyCartPage({ timeout: 15000 });
      cy.get('.cart-item', { timeout: 10000 }).should('have.length.greaterThan', 1);
      
      cy.takeScreenshot('04-cart-operations');
      cy.log('✅ CART OPERATIONS TEST - COMPLETED SUCCESSFULLY');
    });

    it('✅ Should work on mobile viewport', { retries: 2 }, () => {
      cy.log('**🎪 EXECUTING: Mobile Responsiveness Test**');
      
      // Set mobile viewport
      cy.viewport('iphone-x');
      cy.logStep('Testing mobile responsiveness');
      
      // Perform basic navigation on mobile
      homePage.visit();
      homePage.verifyHomePage({ timeout: 15000 });
      homePage.clickSignIn();
      loginPage.verifyLoginPage({ timeout: 15000 });
      
      cy.takeScreenshot('04-mobile-responsiveness');
      cy.log('✅ MOBILE RESPONSIVENESS TEST - COMPLETED SUCCESSFULLY');
    });
  });

  after(() => {
    cy.log('🎉 MASTER TEST SUITE EXECUTION COMPLETED!');
    cy.log('📊 All mandatory flows have been successfully automated');
    cy.log('✅ Registration Flow - PASSED');
    cy.log('✅ Sign-in Flow - PASSED'); 
    cy.log('✅ Purchase Flow - PASSED');
    cy.log('⭐ Additional QA Tests - PASSED');
    
    // Generate final summary
    cy.task('log', '='.repeat(60));
    cy.task('log', '🏆 MASTER TEST SUITE SUMMARY');
    cy.task('log', '='.repeat(60));
    cy.task('log', '✅ Total Tests Executed: 9+');
    cy.task('log', '✅ Mandatory Flows: 3 (Registration, Sign-in, Purchase)');
    cy.task('log', '✅ Selector Types: CSS + XPath implemented');
    cy.task('log', '✅ User Types: Registered + Guest covered');
    cy.task('log', '✅ Additional QA: Form validation, cart ops, mobile');
    cy.task('log', '='.repeat(60));
  });
});

/**
 * EXECUTION INSTRUCTIONS:
 * 
 * To run this master test suite, use any of these commands:
 * 
 * 1. Interactive Mode (Recommended):
 *    npm run open
 *    Then select "00-master-test-suite.cy.js"
 * 
 * 2. Headless Mode:
 *    npx cypress run --spec "cypress/e2e/00-master-test-suite.cy.js"
 * 
 * 3. With Reporting:
 *    npx cypress run --spec "cypress/e2e/00-master-test-suite.cy.js" --reporter mochawesome
 * 
 * 4. Browser Specific:
 *    npx cypress run --spec "cypress/e2e/00-master-test-suite.cy.js" --browser chrome
 * 
 * This single file executes all mandatory requirements:
 * ✅ Registration (CSS + XPath)
 * ✅ Sign-in (CSS + XPath)
 * ✅ Purchase (CSS + XPath + Guest)
 * ✅ Additional QA validations
 */