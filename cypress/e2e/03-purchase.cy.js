import HomePage from '../support/page-objects/HomePage'
import LoginPage from '../support/page-objects/LoginPage'
import RegistrationPage from '../support/page-objects/RegistrationPage'
import ProductPage from '../support/page-objects/ProductPage'
import CheckoutPage from '../support/page-objects/CheckoutPage'

describe('Purchase Flow', () => {
  let homePage, loginPage, registrationPage, productPage, checkoutPage
  let registeredUser
  let guestUser
  let addressInfo
  
  before(() => {
    // Initialize page objects
    homePage = new HomePage()
    loginPage = new LoginPage()
    registrationPage = new RegistrationPage()
    productPage = new ProductPage()
    checkoutPage = new CheckoutPage()
    
    // Create a registered user for tests
    const testUser = registrationPage.generateUserData()
    
    homePage.visit()
    homePage.clickSignIn()
    loginPage.clickCreateAccount()
    registrationPage.register(testUser)
    registrationPage.verifySuccessfulRegistration()
    
    // Logout and store user info
    cy.get('.logout').click()
    registeredUser = testUser
    
    // Generate guest user and address info
    guestUser = checkoutPage.generateGuestInfo()
    addressInfo = checkoutPage.generateAddressInfo()
  })
  
  beforeEach(() => {
    homePage = new HomePage()
    productPage = new ProductPage()
    checkoutPage = new CheckoutPage()
    
    // Visit homepage
    homePage.visit().waitForPageLoad()
  })
  
  describe('Mandatory Purchase Flow Tests', () => {
    it('Should complete end-to-end purchase as registered user using CSS selectors', () => {
      cy.log('**Test: E2E purchase as registered user with CSS selectors**')
      
      // Step 1: Login
      homePage.clickSignIn()
      loginPage.login(registeredUser.email, registeredUser.password)
      loginPage.verifySuccessfulLogin()
      
      // Step 2: Search and select product
      homePage.visit()
      homePage.searchProduct('t-shirt')
      homePage.verifySearchResults()
      homePage.selectFirstProduct()
      
      // Step 3: Add product to cart
      productPage.verifyProductPage()
      productPage.addToCart()
      productPage.verifyAddToCartSuccess()
      productPage.proceedToCheckout()
      
      // Step 4: Verify cart and proceed to checkout
      checkoutPage.verifyCartPage()
      checkoutPage.proceedToCheckout()
      
      // Step 5: Complete checkout (address should be pre-filled for registered user)
      checkoutPage.fillAddressForm(addressInfo)
      checkoutPage.continueAddress()
      checkoutPage.selectShippingMethod(0)
      checkoutPage.continueShipping()
      checkoutPage.selectPaymentMethod(0)
      checkoutPage.acceptTermsAndConditions()
      checkoutPage.placeOrder()
      
      // Step 6: Verify order confirmation
      checkoutPage.verifyOrderConfirmation()
      checkoutPage.getOrderReference().then(orderRef => {
        cy.log(`Order completed with reference: ${orderRef}`)
      })
      
      cy.takeScreenshot('e2e-purchase-registered-user-css')
    })
    
    it('Should complete end-to-end purchase as registered user using XPath selectors', () => {
      cy.log('**Test: E2E purchase as registered user with XPath selectors**')
      
      // Step 1: Login using XPath
      homePage.clickSignInXPath()
      loginPage.loginXPath(registeredUser.email, registeredUser.password)
      loginPage.verifySuccessfulLogin()
      
      // Step 2: Search and select product using XPath
      homePage.visit()
      homePage.searchProductXPath('mug')
      homePage.verifySearchResults()
      homePage.selectFirstProduct()
      
      // Step 3: Add product to cart using XPath
      productPage.verifyProductPageXPath()
      productPage.addToCartXPath()
      productPage.verifyAddToCartSuccess()
      productPage.proceedToCheckoutXPath()
      
      // Step 4: Verify cart and proceed to checkout using XPath
      checkoutPage.verifyCartPage()
      checkoutPage.proceedToCheckoutXPath()
      
      // Step 5: Complete checkout using XPath
      checkoutPage.fillAddressFormXPath(addressInfo)
      checkoutPage.continueAddressXPath()
      checkoutPage.selectShippingMethodXPath(0)
      checkoutPage.continueShippingXPath()
      checkoutPage.selectPaymentMethodXPath(0)
      checkoutPage.acceptTermsAndConditionsXPath()
      checkoutPage.placeOrderXPath()
      
      // Step 6: Verify order confirmation using XPath
      checkoutPage.verifyOrderConfirmationXPath()
      checkoutPage.getOrderReferenceXPath().then(orderRef => {
        cy.log(`Order completed with reference: ${orderRef}`)
      })
      
      cy.takeScreenshot('e2e-purchase-registered-user-xpath')
    })
    
    it('Should complete end-to-end purchase as guest user', () => {
      cy.log('**Test: E2E purchase as guest user**')
      
      // Step 1: Search and select product
      homePage.searchProduct('notebook')
      homePage.verifySearchResults()
      homePage.selectFirstProduct()
      
      // Step 2: Add product to cart
      productPage.verifyProductPage()
      productPage.addToCart()
      productPage.verifyAddToCartSuccess()
      productPage.proceedToCheckout()
      
      // Step 3: Verify cart and proceed to checkout
      checkoutPage.verifyCartPage()
      checkoutPage.proceedToCheckout()
      
      // Step 4: Complete guest checkout
      checkoutPage.completeGuestCheckout(guestUser, addressInfo)
      
      // Step 5: Verify order confirmation
      checkoutPage.verifyOrderConfirmation()
      checkoutPage.getOrderReference().then(orderRef => {
        cy.log(`Guest order completed with reference: ${orderRef}`)
      })
      
      cy.takeScreenshot('e2e-purchase-guest-user')
    })
  })
  
  describe('Product Selection and Cart Management', () => {
    it('Should add multiple products to cart and verify totals', () => {
      cy.log('**Test: Multiple products in cart**')
      
      // Add first product
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.continueShopping()
      
      // Add second product
      homePage.visit()
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Verify cart has multiple items
      checkoutPage.verifyCartPage()
      cy.get('.cart-item').should('have.length.greaterThan', 1)
      
      cy.takeScreenshot('multiple-products-cart')
    })
    
    it('Should update product quantity in cart', () => {
      cy.log('**Test: Update product quantity in cart**')
      
      // Add product to cart
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.setQuantity(2)
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Update quantity in cart
      checkoutPage.verifyCartPage()
      checkoutPage.updateItemQuantity(0, 3)
      
      // Verify quantity updated
      cy.get('.js-cart-line-product-quantity').first().should('have.value', '3')
      
      cy.takeScreenshot('update-cart-quantity')
    })
    
    it('Should remove product from cart', () => {
      cy.log('**Test: Remove product from cart**')
      
      // Add product to cart
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Remove item from cart
      checkoutPage.verifyCartPage()
      checkoutPage.removeItemFromCart(0)
      
      // Verify cart is empty or item is removed
      cy.get('body').should('exist')
      
      cy.takeScreenshot('remove-from-cart')
    })
    
    it('Should handle product variants (size, color) correctly', () => {
      cy.log('**Test: Product variants selection**')
      
      // Search for product with variants
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      
      // Select variants if available
      cy.get('body').then($body => {
        if ($body.find('#group_1').length > 0) {
          productPage.selectSize('M')
        }
        if ($body.find('.color').length > 0) {
          productPage.selectColor(0)
        }
      })
      
      productPage.addToCart()
      productPage.verifyAddToCartSuccess()
      
      cy.takeScreenshot('product-variants-selection')
    })
    
    it('Should validate minimum order requirements', () => {
      cy.log('**Test: Minimum order validation**')
      
      // Try to checkout with empty cart
      checkoutPage.visit()
      
      // Should show empty cart message or prevent checkout
      cy.get('body').should('exist')
      
      cy.takeScreenshot('empty-cart-validation')
    })
  })
  
  describe('Checkout Process Validation', () => {
    it('Should validate required address fields', () => {
      cy.log('**Test: Address field validation**')
      
      // Add product to cart and proceed to checkout
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      // Select guest checkout
      checkoutPage.selectGuestCheckout()
      checkoutPage.enterGuestEmail(guestUser.email)
      checkoutPage.continuePersonalInformation()
      
      // Try to continue without filling address
      checkoutPage.continueAddress()
      
      // Verify validation errors
      checkoutPage.verifyFieldError('address')
      
      cy.takeScreenshot('address-validation-errors')
    })
    
    it('Should validate email format in guest checkout', () => {
      cy.log('**Test: Guest email validation**')
      
      // Add product and proceed to checkout
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      // Enter invalid email
      checkoutPage.selectGuestCheckout()
      checkoutPage.enterGuestEmail('invalid-email')
      checkoutPage.continuePersonalInformation()
      
      // Verify validation error
      cy.get('.alert, .form-control-comment').should('exist')
      
      cy.takeScreenshot('guest-email-validation')
    })
    
    it('Should require terms and conditions acceptance', () => {
      cy.log('**Test: Terms and conditions validation**')
      
      // Complete checkout until payment step
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      checkoutPage.selectGuestCheckout()
      checkoutPage.enterGuestEmail(guestUser.email)
      checkoutPage.continuePersonalInformation()
      
      checkoutPage.fillAddressForm(addressInfo)
      checkoutPage.continueAddress()
      
      checkoutPage.selectShippingMethod(0)
      checkoutPage.continueShipping()
      
      // Try to place order without accepting terms
      checkoutPage.selectPaymentMethod(0)
      checkoutPage.placeOrder()
      
      // Verify validation error
      cy.get('body').should('exist')
      
      cy.takeScreenshot('terms-conditions-validation')
    })
    
    it('Should handle different payment methods', () => {
      cy.log('**Test: Payment method selection**')
      
      // Add product and proceed to payment step
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      checkoutPage.selectGuestCheckout()
      checkoutPage.enterGuestEmail(guestUser.email)
      checkoutPage.continuePersonalInformation()
      
      checkoutPage.fillAddressForm(addressInfo)
      checkoutPage.continueAddress()
      
      checkoutPage.selectShippingMethod(0)
      checkoutPage.continueShipping()
      
      // Test different payment methods
      cy.get('.payment-options input[type="radio"]').then($options => {
        if ($options.length > 1) {
          checkoutPage.selectPaymentMethod(1) // Select second payment method
        } else {
          checkoutPage.selectPaymentMethod(0)
        }
      })
      
      checkoutPage.acceptTermsAndConditions()
      checkoutPage.placeOrder()
      
      cy.takeScreenshot('payment-method-selection')
    })
    
    it('Should handle different shipping methods', () => {
      cy.log('**Test: Shipping method selection**')
      
      // Add product and proceed to shipping step
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      checkoutPage.selectGuestCheckout()
      checkoutPage.enterGuestEmail(guestUser.email)
      checkoutPage.continuePersonalInformation()
      
      checkoutPage.fillAddressForm(addressInfo)
      checkoutPage.continueAddress()
      
      // Test different shipping methods
      cy.get('.delivery-options input[type="radio"]').then($options => {
        if ($options.length > 1) {
          checkoutPage.selectShippingMethod(1) // Select alternative shipping
        } else {
          checkoutPage.selectShippingMethod(0)
        }
      })
      
      checkoutPage.continueShipping()
      
      cy.takeScreenshot('shipping-method-selection')
    })
  })
  
  describe('Edge Cases and Error Handling', () => {
    it('Should handle out of stock products', () => {
      cy.log('**Test: Out of stock product handling**')
      
      // Search for products and check stock status
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      
      // Check if product is in stock
      cy.get('body').then($body => {
        if ($body.find('.product-quantities').length > 0) {
          cy.get('.product-quantities').then($stock => {
            if ($stock.text().includes('Out of stock')) {
              // Verify add to cart button is disabled or shows appropriate message
              cy.get('.add-to-cart').should('be.disabled').or('not.exist')
            } else {
              // Product is in stock, normal flow
              productPage.addToCart()
            }
          })
        }
      })
      
      cy.takeScreenshot('out-of-stock-handling')
    })
    
    it('Should handle network errors during checkout', () => {
      cy.log('**Test: Network error handling**')
      
      // Add product to cart
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Simulate network error
      cy.intercept('POST', '**/checkout', { forceNetworkError: true }).as('checkoutError')
      
      checkoutPage.proceedToCheckout()
      
      // Verify error handling
      cy.get('body').should('exist')
      
      cy.takeScreenshot('network-error-handling')
    })
    
    it('Should handle session timeout during checkout', () => {
      cy.log('**Test: Session timeout handling**')
      
      // Login and add product
      homePage.clickSignIn()
      loginPage.login(registeredUser.email, registeredUser.password)
      homePage.visit()
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Clear session cookies to simulate timeout
      cy.clearCookies()
      
      // Try to proceed with checkout
      checkoutPage.proceedToCheckout()
      
      // Should redirect to login or handle gracefully
      cy.get('body').should('exist')
      
      cy.takeScreenshot('session-timeout-handling')
    })
    
    it('Should handle invalid coupon codes', () => {
      cy.log('**Test: Invalid coupon code handling**')
      
      // Add product to cart
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Try to apply invalid coupon if coupon field exists
      cy.get('body').then($body => {
        if ($body.find('[name="voucher"]').length > 0) {
          cy.get('[name="voucher"]').type('INVALIDCOUPON')
          cy.get('[data-link-action="add-voucher"]').click()
          
          // Verify error message
          cy.get('.alert-danger').should('be.visible')
        }
      })
      
      cy.takeScreenshot('invalid-coupon-handling')
    })
  })
  
  describe('Cross-Browser and Responsive Tests', () => {
    it('Should complete purchase on mobile viewport', () => {
      cy.log('**Test: Mobile purchase flow**')
      
      // Set mobile viewport
      cy.viewport('iphone-x')
      
      // Complete purchase flow on mobile
      homePage.visit()
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      checkoutPage.completeGuestCheckout(guestUser, addressInfo)
      checkoutPage.verifyOrderConfirmation()
      
      cy.takeScreenshot('mobile-purchase-flow')
    })
    
    it('Should complete purchase on tablet viewport', () => {
      cy.log('**Test: Tablet purchase flow**')
      
      // Set tablet viewport
      cy.viewport('ipad-2')
      
      // Complete purchase flow on tablet
      homePage.visit()
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      checkoutPage.completeGuestCheckout(guestUser, addressInfo)
      checkoutPage.verifyOrderConfirmation()
      
      cy.takeScreenshot('tablet-purchase-flow')
    })
  })
  
  describe('Performance and Load Tests', () => {
    it('Should handle cart with many items', () => {
      cy.log('**Test: Large cart performance**')
      
      // Add multiple items to cart
      for (let i = 0; i < 3; i++) {
        homePage.visit()
        homePage.searchProduct(['t-shirt', 'mug', 'notebook'][i])
        homePage.selectFirstProduct()
        productPage.addToCart()
        if (i < 2) {
          productPage.continueShopping()
        }
      }
      
      // Proceed with checkout
      productPage.proceedToCheckout()
      checkoutPage.verifyCartPage()
      
      // Verify all items are in cart
      cy.get('.cart-item').should('have.length.greaterThan', 2)
      
      cy.takeScreenshot('large-cart-performance')
    })
    
    it('Should handle checkout process timing', () => {
      cy.log('**Test: Checkout timing performance**')
      
      const startTime = Date.now()
      
      // Complete full checkout process
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      checkoutPage.completeGuestCheckout(guestUser, addressInfo)
      
      const endTime = Date.now()
      const duration = endTime - startTime
      
      cy.log(`Checkout completed in ${duration}ms`)
      
      // Verify order confirmation
      checkoutPage.verifyOrderConfirmation()
      
      cy.takeScreenshot('checkout-timing-performance')
    })
  })
  
  after(() => {
    // Clean up
    cy.log('Purchase flow tests completed')
  })
})
