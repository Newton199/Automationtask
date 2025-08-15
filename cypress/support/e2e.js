// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Hide XHR requests in command log (optional)
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

// Global error handling
Cypress.on('uncaught:exception', (err, runnable) => {
  // Returning false prevents Cypress from failing the test on uncaught exceptions
  // This is useful for third-party scripts that might throw errors
  if (err.message.includes('ResizeObserver loop limit exceeded') || 
      err.message.includes('Non-Error promise rejection captured')) {
    return false
  }
  return true
})

// Before each test
beforeEach(() => {
  // Set up viewport and ensure clean state
  cy.viewport(1280, 720)
  
  // Clear cookies and local storage before each test
  cy.clearCookies()
  cy.clearLocalStorage()
  
  // Visit the base URL and wait for page load
  cy.visit('/')
  cy.waitForPageLoad()
})

// After each test
afterEach(() => {
  // Take screenshot on failure
  cy.on('fail', (error) => {
    cy.takeScreenshot('failure')
    throw error
  })
})
