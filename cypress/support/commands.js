// Custom Commands for PrestaShop Automation

// Import cypress-xpath for XPath support
require('cypress-xpath')

// Command to generate random email
Cypress.Commands.add('generateRandomEmail', () => {
  const timestamp = Date.now()
  return `testuser${timestamp}@example.com`
})

// Command to wait for page load
Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('be.visible')
  // Wait for PrestaShop specific elements to load
  cy.get('.page-loading', { timeout: 1000 }).should('not.exist')
  cy.wait(3000) // Allow for dynamic content to load
})

// Command to handle PrestaShop demo site loading
Cypress.Commands.add('waitForPrestaShop', () => {
  cy.get('body').should('be.visible')
  // Handle the "shop is on its way" message
  cy.get('body').then($body => {
    if ($body.text().includes('shop is on its way')) {
      cy.wait(10000) // Wait for shop to be ready
      cy.reload()
    }
  })
  cy.wait(2000)
})

// Command to handle cookie consent for PrestaShop
Cypress.Commands.add('handleCookieConsent', () => {
  cy.get('body').then($body => {
    const cookieSelectors = [
      '[id*="cookie"] button',
      '.cookie-consent button',
      '.gdpr button',
      'button[onclick*="cookie"]'
    ]
    
    cookieSelectors.forEach(selector => {
      if ($body.find(selector).length > 0) {
        cy.get(selector).contains(/accept|ok|agree/i).click({ force: true })
        return false // Break the loop
      }
    })
  })
})

// Command to handle dynamic waits
Cypress.Commands.add('waitForElement', (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should('be.visible')
})

// Command to wait for XPath element
Cypress.Commands.add('waitForXPath', (xpath, timeout = 10000) => {
  cy.xpath(xpath, { timeout }).should('be.visible')
})

// Command to scroll to element and click
Cypress.Commands.add('scrollAndClick', (selector) => {
  cy.get(selector).scrollIntoView().should('be.visible').click()
})

// Command to type with delay (for better stability)
Cypress.Commands.add('typeSlowly', { prevSubject: true }, (subject, text, delay = 100) => {
  return cy.wrap(subject).type(text, { delay })
})

// Command to clear and type
Cypress.Commands.add('clearAndType', { prevSubject: true }, (subject, text) => {
  return cy.wrap(subject).clear().type(text)
})

// Command to handle alerts/confirmations
Cypress.Commands.add('handleAlert', (action = 'accept') => {
  cy.window().then((win) => {
    cy.stub(win, 'alert').as('windowAlert')
    cy.stub(win, 'confirm').returns(action === 'accept')
  })
})

// Command for taking screenshots with custom names
Cypress.Commands.add('takeScreenshot', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  cy.screenshot(`${name}_${timestamp}`)
})

// Command to verify URL contains text
Cypress.Commands.add('verifyUrlContains', (text) => {
  cy.url().should('contain', text)
})

// Command to log test steps
Cypress.Commands.add('logStep', (message) => {
  cy.log(`**Step: ${message}**`)
  cy.task('log', `Step: ${message}`)
})

// Command to retry action on failure
Cypress.Commands.add('retryAction', (action, maxRetries = 3) => {
  const attempt = (retryCount = 0) => {
    try {
      action()
    } catch (error) {
      if (retryCount < maxRetries) {
        cy.wait(1000)
        attempt(retryCount + 1)
      } else {
        throw error
      }
    }
  }
  attempt()
})
