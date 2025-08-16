describe('Inspect PrestaShop Demo Site', () => {
  it('Should inspect actual DOM structure', () => {
    cy.visit('https://demo.prestashop.com/#/en/front')
    cy.wait(5000) // Wait for Vue.js to load
    
    // Log the page structure
    cy.get('body').then($body => {
      cy.log('Page loaded, inspecting structure...')
      
      // Look for sign-in links
      cy.get('a').each($el => {
        const text = $el.text().toLowerCase()
        const href = $el.attr('href')
        if (text.includes('sign') || text.includes('login') || text.includes('account')) {
          cy.log(`Sign-in link found: ${text} - ${href} - ${$el.attr('class')}`)
        }
      })
      
      // Look for search elements
      cy.get('input').each($el => {
        const type = $el.attr('type')
        const name = $el.attr('name')
        const placeholder = $el.attr('placeholder')
        if (type === 'search' || name === 's' || placeholder?.toLowerCase().includes('search')) {
          cy.log(`Search input found: type=${type}, name=${name}, placeholder=${placeholder}, class=${$el.attr('class')}`)
        }
      })
      
      // Look for buttons
      cy.get('button').each($el => {
        const text = $el.text().toLowerCase()
        if (text.includes('search') || text.includes('submit')) {
          cy.log(`Search button found: ${text} - ${$el.attr('class')}`)
        }
      })
      
      // Look for product elements
      cy.get('[class*="product"]').each($el => {
        cy.log(`Product element found: ${$el.attr('class')}`)
      })
    })
    
    // Take screenshot for manual inspection
    cy.screenshot('site-inspection')
  })
  
  it('Should find and test sign-in flow', () => {
    cy.visit('https://demo.prestashop.com/#/en/front')
    cy.wait(5000)
    
    // Try different sign-in selectors
    const signInSelectors = [
      'a[href*="login"]',
      'a[href*="sign"]',
      '.user-info a',
      '[data-testid*="sign"]',
      '[data-testid*="login"]',
      'a:contains("Sign in")',
      'a:contains("Login")',
      'a:contains("My account")'
    ]
    
    signInSelectors.forEach(selector => {
      cy.get('body').then($body => {
        if ($body.find(selector).length > 0) {
          cy.log(`✅ Sign-in selector works: ${selector}`)
          cy.get(selector).first().should('be.visible')
        } else {
          cy.log(`❌ Sign-in selector failed: ${selector}`)
        }
      })
    })
  })
})
