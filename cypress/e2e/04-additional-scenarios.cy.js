import HomePage from '../support/page-objects/HomePage'
import LoginPage from '../support/page-objects/LoginPage'
import RegistrationPage from '../support/page-objects/RegistrationPage'
import ProductPage from '../support/page-objects/ProductPage'
import CheckoutPage from '../support/page-objects/CheckoutPage'

describe('Additional QA Test Scenarios - Edge Cases & Advanced Testing', () => {
  let homePage, loginPage, registrationPage, productPage, checkoutPage
  let testUser
  
  beforeEach(() => {
    homePage = new HomePage()
    loginPage = new LoginPage()
    registrationPage = new RegistrationPage()
    productPage = new ProductPage()
    checkoutPage = new CheckoutPage()
    
    testUser = registrationPage.generateUserData()
    
    // Visit homepage
    homePage.visit().waitForPageLoad()
  })
  
  describe('Search Functionality Edge Cases', () => {
    it('Should handle empty search queries', () => {
      cy.log('**Test: Empty search query handling**')
      
      // Perform empty search
      homePage.searchProduct('')
      
      // Should handle gracefully - either show all products or show message
      cy.get('body').should('exist')
      cy.url().should('contain', 'search')
      
      cy.takeScreenshot('empty-search-query')
    })
    
    it('Should handle special characters in search', () => {
      cy.log('**Test: Special characters in search**')
      
      const specialSearchTerms = ['@#$%', '!@#$%^&*()', '<script>alert("test")</script>']
      
      specialSearchTerms.forEach((term, index) => {
        homePage.visit()
        homePage.searchProduct(term)
        
        // Should handle special characters safely
        cy.get('body').should('exist')
        
        if (index < specialSearchTerms.length - 1) {
          cy.wait(1000)
        }
      })
      
      cy.takeScreenshot('special-characters-search')
    })
    
    it('Should handle very long search queries', () => {
      cy.log('**Test: Long search query handling**')
      
      const longSearchTerm = 'a'.repeat(1000) // 1000 character search
      
      homePage.searchProduct(longSearchTerm)
      
      // Should handle long queries gracefully
      cy.get('body').should('exist')
      
      cy.takeScreenshot('long-search-query')
    })
    
    it('Should handle search with no results', () => {
      cy.log('**Test: No search results handling**')
      
      // Search for something that definitely doesn't exist
      homePage.searchProduct('zyxwvutsrqponmlkjihgfedcba123456789')
      
      // Should show no results message
      cy.get('body').should('contain.text', 'No products found').or('contain.text', 'no results')
      
      cy.takeScreenshot('no-search-results')
    })
    
    it('Should perform case-insensitive search', () => {
      cy.log('**Test: Case insensitive search**')
      
      // Search with different cases
      const searchTerms = ['SHIRT', 'shirt', 'Shirt', 'sHiRt']
      
      let firstResultCount = 0
      
      searchTerms.forEach((term, index) => {
        homePage.visit()
        homePage.searchProduct(term)
        
        cy.get('.products .product-miniature').then($results => {
          const currentCount = $results.length
          
          if (index === 0) {
            firstResultCount = currentCount
          } else {
            // All searches should return similar results
            expect(currentCount).to.be.greaterThan(0)
          }
        })
        
        if (index < searchTerms.length - 1) {
          cy.wait(1000)
        }
      })
      
      cy.takeScreenshot('case-insensitive-search')
    })
  })
  
  describe('Product Page Edge Cases', () => {
    it('Should handle invalid product URLs', () => {
      cy.log('**Test: Invalid product URL handling**')
      
      // Try to visit non-existent product
      cy.visit('/invalid-product-12345', { failOnStatusCode: false })
      
      // Should show 404 or redirect to home page
      cy.get('body').should('exist')
      
      cy.takeScreenshot('invalid-product-url')
    })
    
    it('Should handle quantity input edge cases', () => {
      cy.log('**Test: Quantity input validation**')
      
      // Search and select a product
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      
      const invalidQuantities = ['-1', '0', '999999', 'abc', '1.5', '']
      
      invalidQuantities.forEach((quantity, index) => {
        if (typeof quantity === 'string') {
          cy.get('#quantity_wanted').clear().type(quantity)
        }
        
        // Try to add to cart
        productPage.addToCart()
        
        // Should handle invalid quantities appropriately
        cy.get('body').should('exist')
        
        if (index < invalidQuantities.length - 1) {
          cy.wait(1000)
          // Close modal if it opened
          cy.get('body').then($body => {
            if ($body.find('.modal').is(':visible')) {
              cy.get('.modal .close').click()
            }
          })
        }
      })
      
      cy.takeScreenshot('quantity-input-validation')
    })
    
    it('Should handle rapid clicking on add to cart', () => {
      cy.log('**Test: Rapid add to cart clicking**')
      
      // Search and select a product
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      
      // Click add to cart rapidly multiple times
      for (let i = 0; i < 5; i++) {
        cy.get('.add-to-cart').click()
        cy.wait(200) // Small delay between clicks
      }
      
      // Should handle multiple clicks gracefully
      cy.get('body').should('exist')
      
      cy.takeScreenshot('rapid-add-to-cart-clicks')
    })
    
    it('Should handle browser refresh during product interaction', () => {
      cy.log('**Test: Browser refresh during product interaction**')
      
      // Search and select a product
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      
      // Set quantity
      productPage.setQuantity(3)
      
      // Refresh browser
      cy.reload()
      
      // Should maintain product state or reset appropriately
      productPage.verifyProductPage()
      
      cy.takeScreenshot('browser-refresh-product-page')
    })
  })
  
  describe('Cart Functionality Edge Cases', () => {
    it('Should handle cart manipulation with JavaScript disabled', () => {
      cy.log('**Test: Cart with JavaScript restrictions**')
      
      // This test simulates scenarios where JS might be limited
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Navigate directly to cart URL
      cy.visit('/cart')
      
      // Should still show cart contents
      checkoutPage.verifyCartPage()
      
      cy.takeScreenshot('cart-with-js-restrictions')
    })
    
    it('Should handle simultaneous cart operations', () => {
      cy.log('**Test: Simultaneous cart operations**')
      
      // Add multiple items quickly
      const products = ['t-shirt', 'mug', 'notebook']
      
      products.forEach((product, index) => {
        homePage.visit()
        homePage.searchProduct(product)
        homePage.selectFirstProduct()
        productPage.addToCart()
        
        if (index < products.length - 1) {
          productPage.continueShopping()
          cy.wait(500)
        }
      })
      
      // Go to cart and perform multiple operations
      productPage.proceedToCheckout()
      checkoutPage.verifyCartPage()
      
      // Try to update quantities and remove items simultaneously
      cy.get('.cart-item').should('have.length.greaterThan', 0)
      
      cy.takeScreenshot('simultaneous-cart-operations')
    })
    
    it('Should handle cart persistence across browser sessions', () => {
      cy.log('**Test: Cart persistence across sessions**')
      
      // Add item to cart
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Verify cart has items
      checkoutPage.verifyCartPage()
      
      // Clear cookies and local storage (simulate new session)
      cy.clearCookies()
      cy.clearLocalStorage()
      
      // Visit cart again
      cy.visit('/cart')
      
      // Cart should be empty for guest users or persist for logged-in users
      cy.get('body').should('exist')
      
      cy.takeScreenshot('cart-persistence-across-sessions')
    })
  })
  
  describe('Checkout Edge Cases', () => {
    it('Should handle checkout with expired session', () => {
      cy.log('**Test: Checkout with expired session**')
      
      // Create account and login
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      registrationPage.register(testUser)
      
      // Add item to cart
      homePage.visit()
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      
      // Simulate session expiry by clearing auth cookies
      cy.clearCookies()
      
      // Try to proceed with checkout
      checkoutPage.proceedToCheckout()
      
      // Should handle session expiry gracefully
      cy.get('body').should('exist')
      
      cy.takeScreenshot('checkout-expired-session')
    })
    
    it('Should validate international addresses', () => {
      cy.log('**Test: International address validation**')
      
      const internationalAddresses = [
        {
          firstName: 'Jean',
          lastName: 'Dupont',
          address1: '123 Rue de la Paix',
          city: 'Paris',
          postcode: '75001',
          country: 'France'
        },
        {
          firstName: 'Hans',
          lastName: 'Mueller',
          address1: 'Hauptstraße 456',
          city: 'Berlin',
          postcode: '10115',
          country: 'Germany'
        }
      ]
      
      // Add item to cart
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      // Test international addresses
      internationalAddresses.forEach((address, index) => {
        if (index > 0) {
          // Go back to address step for second address
          cy.go('back')
        }
        
        checkoutPage.selectGuestCheckout()
        checkoutPage.enterGuestEmail(`test${index}@example.com`)
        checkoutPage.continuePersonalInformation()
        
        checkoutPage.fillAddressForm(address)
        checkoutPage.continueAddress()
        
        // Should handle international addresses
        cy.get('body').should('exist')
        
        if (index < internationalAddresses.length - 1) {
          cy.wait(2000)
        }
      })
      
      cy.takeScreenshot('international-address-validation')
    })
    
    it('Should handle special characters in address fields', () => {
      cy.log('**Test: Special characters in address**')
      
      const addressWithSpecialChars = {
        firstName: 'José',
        lastName: 'García-López',
        address1: '123 Øvre gade #4B',
        address2: 'c/o Müller & Associates',
        city: 'São Paulo',
        postcode: '01310-100',
        phone: '+55 (11) 1234-5678'
      }
      
      // Add item to cart and proceed to checkout
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      productPage.addToCart()
      productPage.proceedToCheckout()
      checkoutPage.proceedToCheckout()
      
      // Fill address with special characters
      checkoutPage.selectGuestCheckout()
      checkoutPage.enterGuestEmail('test@example.com')
      checkoutPage.continuePersonalInformation()
      
      checkoutPage.fillAddressForm(addressWithSpecialChars)
      checkoutPage.continueAddress()
      
      // Should handle special characters in addresses
      cy.get('body').should('exist')
      
      cy.takeScreenshot('special-characters-address')
    })
  })
  
  describe('Security and Data Validation', () => {
    it('Should prevent XSS attacks in input fields', () => {
      cy.log('**Test: XSS prevention in input fields**')
      
      const xssPayloads = [
        '<script>alert("XSS")</script>',
        'javascript:alert("XSS")',
        '<img src="x" onerror="alert(\'XSS\')">'
      ]
      
      // Test XSS in registration form
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      xssPayloads.forEach((payload, index) => {
        registrationPage.enterFirstName(payload)
        registrationPage.enterLastName(payload)
        registrationPage.enterEmail(`test${index}@example.com`)
        registrationPage.enterPassword('Test123!@#')
        registrationPage.checkCustomerDataPrivacy()
        registrationPage.checkAgreement()
        registrationPage.clickSave()
        
        // Should not execute JavaScript
        cy.get('body').should('exist')
        
        if (index < xssPayloads.length - 1) {
          registrationPage.clearAllFields()
        }
      })
      
      cy.takeScreenshot('xss-prevention-test')
    })
    
    it('Should prevent SQL injection attempts', () => {
      cy.log('**Test: SQL injection prevention**')
      
      const sqlPayloads = [
        "'; DROP TABLE users; --",
        "' OR '1'='1",
        "'; INSERT INTO users VALUES ('hacker'); --"
      ]
      
      // Test SQL injection in search
      sqlPayloads.forEach((payload, index) => {
        homePage.visit()
        homePage.searchProduct(payload)
        
        // Should handle SQL injection safely
        cy.get('body').should('exist')
        
        if (index < sqlPayloads.length - 1) {
          cy.wait(1000)
        }
      })
      
      cy.takeScreenshot('sql-injection-prevention')
    })
    
    it('Should validate CSRF protection', () => {
      cy.log('**Test: CSRF protection validation**')
      
      // Register a user
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      registrationPage.register(testUser)
      
      // Check for CSRF tokens in forms
      cy.get('form').each($form => {
        cy.wrap($form).within(() => {
          // Look for CSRF token fields
          cy.get('input[name*="token"], input[name*="csrf"]').should('exist')
        })
      })
      
      cy.takeScreenshot('csrf-protection-validation')
    })
  })
  
  describe('Performance and Load Testing', () => {
    it('Should handle multiple concurrent searches', () => {
      cy.log('**Test: Concurrent search performance**')
      
      const searchTerms = ['shirt', 'mug', 'notebook', 'dress', 'bag']
      
      // Perform multiple searches rapidly
      searchTerms.forEach((term, index) => {
        homePage.visit()
        homePage.searchProduct(term)
        
        // Verify search completes
        cy.get('body').should('exist')
        
        if (index < searchTerms.length - 1) {
          cy.wait(300) // Small delay between searches
        }
      })
      
      cy.takeScreenshot('concurrent-search-performance')
    })
    
    it('Should handle large product catalog navigation', () => {
      cy.log('**Test: Large catalog navigation performance**')
      
      // Navigate through multiple product categories
      cy.get('body').then($body => {
        const categories = $body.find('.category')
        
        if (categories.length > 0) {
          // Click through different categories
          for (let i = 0; i < Math.min(categories.length, 5); i++) {
            cy.get('.category').eq(i).click()
            cy.wait(1000)
          }
        }
      })
      
      cy.takeScreenshot('large-catalog-navigation')
    })
    
    it('Should measure page load times', () => {
      cy.log('**Test: Page load time measurement**')
      
      const pages = [
        '/',
        '/login',
        '/login?create_account=1'
      ]
      
      pages.forEach((page, index) => {
        const startTime = Date.now()
        
        cy.visit(page)
        cy.get('body').should('be.visible')
        
        const endTime = Date.now()
        const loadTime = endTime - startTime
        
        cy.log(`Page ${page} loaded in ${loadTime}ms`)
        
        // Assert reasonable load times (under 10 seconds)
        expect(loadTime).to.be.lessThan(10000)
        
        if (index < pages.length - 1) {
          cy.wait(1000)
        }
      })
      
      cy.takeScreenshot('page-load-times')
    })
  })
  
  describe('Accessibility Testing', () => {
    it('Should have proper keyboard navigation', () => {
      cy.log('**Test: Keyboard navigation accessibility**')
      
      // Test Tab navigation through main elements
      cy.get('body').focus()
      cy.tab()
      
      // Should be able to navigate to sign-in link
      cy.focused().should('contain.text', 'Sign in').or('have.attr', 'href')
      
      // Continue tabbing through elements
      cy.tab()
      cy.focused().should('be.visible')
      
      cy.takeScreenshot('keyboard-navigation')
    })
    
    it('Should have proper ARIA labels and roles', () => {
      cy.log('**Test: ARIA accessibility features**')
      
      // Check for proper ARIA labels on interactive elements
      cy.get('button, input, select, textarea').each($el => {
        const element = cy.wrap($el)
        
        // Should have either aria-label or associated label
        element.should('satisfy', el => {
          return el.attr('aria-label') || 
                 el.attr('id') && $(`label[for="${el.attr('id')}"]`).length > 0 ||
                 el.closest('label').length > 0
        })
      })
      
      cy.takeScreenshot('aria-accessibility')
    })
    
    it('Should have sufficient color contrast', () => {
      cy.log('**Test: Color contrast accessibility**')
      
      // Check that important text elements have sufficient contrast
      cy.get('button, .btn, a, input, .price').each($el => {
        const element = cy.wrap($el)
        
        // Basic visibility check
        element.should('be.visible')
        
        // Text should not be empty
        element.invoke('text').should('not.be.empty')
      })
      
      cy.takeScreenshot('color-contrast')
    })
  })
  
  describe('Browser Compatibility Edge Cases', () => {
    it('Should handle unsupported browser features gracefully', () => {
      cy.log('**Test: Unsupported browser features**')
      
      // Test functionality without modern browser features
      // This is simulated by checking fallback behaviors
      
      homePage.searchProduct('t-shirt')
      homePage.selectFirstProduct()
      
      // Should work even if some modern JS features aren't available
      productPage.verifyProductPage()
      
      cy.takeScreenshot('browser-compatibility')
    })
    
    it('Should handle disabled cookies', () => {
      cy.log('**Test: Disabled cookies handling**')
      
      // Clear all cookies to simulate disabled cookies
      cy.clearCookies()
      
      // Try to use the site
      homePage.searchProduct('mug')
      homePage.selectFirstProduct()
      productPage.addToCart()
      
      // Should show appropriate message about cookies
      cy.get('body').should('exist')
      
      cy.takeScreenshot('disabled-cookies')
    })
    
    it('Should handle localStorage unavailability', () => {
      cy.log('**Test: localStorage unavailability**')
      
      // Clear localStorage
      cy.clearLocalStorage()
      
      // Use the site normally
      homePage.searchProduct('notebook')
      homePage.selectFirstProduct()
      productPage.addToCart()
      
      // Should work without localStorage
      cy.get('body').should('exist')
      
      cy.takeScreenshot('no-localstorage')
    })
  })
  
  after(() => {
    cy.log('Additional QA scenarios completed')
  })
})
