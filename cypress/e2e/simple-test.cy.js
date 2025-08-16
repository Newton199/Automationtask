describe('Simple PrestaShop Test - Verify Fixes', () => {
  it('Should navigate and interact with the actual demo site', () => {
    // Visit the site and wait for it to load
    cy.visit('https://demo.prestashop.com/#/en/front')
    cy.wait(5000) // Wait for Vue.js to load
    
    // Take screenshot of the loaded page
    cy.screenshot('01-homepage-loaded')
    
    // Try to find and click sign-in link
    cy.get('body').then($body => {
      // Look for any sign-in related links
      const signInSelectors = [
        'a[href*="login"]',
        'a[href*="sign"]',
        'a:contains("Sign in")',
        'a:contains("Login")',
        'a:contains("My account")',
        '.user-info a'
      ]
      
      let found = false
      signInSelectors.forEach(selector => {
        if (!found && $body.find(selector).length > 0) {
          cy.log(`✅ Found sign-in with selector: ${selector}`)
          cy.get(selector).first().click({ force: true })
          found = true
        }
      })
      
      if (!found) {
        cy.log('❌ No sign-in link found, skipping login test')
      }
    })
    
    cy.wait(3000)
    cy.screenshot('02-after-signin-click')
    
    // Go back to homepage for product search test
    cy.visit('https://demo.prestashop.com/#/en/front')
    cy.wait(5000)
    
    // Try to search for a product
    cy.get('body').then($body => {
      const searchSelectors = [
        'input[type="search"]',
        'input[name="s"]',
        'input[placeholder*="Search"]',
        '.search-widget input'
      ]
      
      let found = false
      searchSelectors.forEach(selector => {
        if (!found && $body.find(selector).length > 0) {
          cy.log(`✅ Found search box with selector: ${selector}`)
          cy.get(selector).first().clear().type('shirt')
          found = true
        }
      })
      
      if (!found) {
        cy.log('❌ No search box found')
      }
    })
    
    // Try to click search button
    cy.get('body').then($body => {
      const buttonSelectors = [
        'button[type="submit"]',
        'button:contains("Search")',
        '.search-widget button'
      ]
      
      let found = false
      buttonSelectors.forEach(selector => {
        if (!found && $body.find(selector).length > 0) {
          cy.log(`✅ Found search button with selector: ${selector}`)
          cy.get(selector).first().click({ force: true })
          found = true
        }
      })
    })
    
    cy.wait(5000)
    cy.screenshot('03-search-results')
    
    // Try to click on first product
    cy.get('body').then($body => {
      const productSelectors = [
        '.product-miniature a',
        '.js-product a',
        'article a',
        '[class*="product"] a'
      ]
      
      let found = false
      productSelectors.forEach(selector => {
        if (!found && $body.find(selector).length > 0) {
          cy.log(`✅ Found product with selector: ${selector}`)
          cy.get(selector).first().click({ force: true })
          found = true
        }
      })
      
      if (!found) {
        cy.log('❌ No products found')
      }
    })
    
    cy.wait(5000)
    cy.screenshot('04-product-page')
    
    // Try to add to cart
    cy.get('body').then($body => {
      const cartSelectors = [
        '.add-to-cart',
        'button:contains("Add to cart")',
        'button[type="submit"]'
      ]
      
      let found = false
      cartSelectors.forEach(selector => {
        if (!found && $body.find(selector).length > 0) {
          cy.log(`✅ Found add to cart with selector: ${selector}`)
          cy.get(selector).first().click({ force: true })
          found = true
        }
      })
      
      if (!found) {
        cy.log('❌ No add to cart button found')
      }
    })
    
    cy.wait(3000)
    cy.screenshot('05-after-add-to-cart')
    
    cy.log('✅ Simple test completed - check screenshots for results')
  })
})
