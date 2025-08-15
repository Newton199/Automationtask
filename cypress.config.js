const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demo.prestashop.com/#/en/front',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    video: true,
    screenshotOnRunFailure: true,
    chromeWebSecurity: false,
    experimentalStudio: true,
    
    // Test files patterns
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    
    // Reporter configuration
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: true,
      json: true,
      charts: true
    },
    
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('task', {
        log(message) {
          console.log(message)
          return null
        },
      })
    },
    
    env: {
      // Environment variables for test data
      testUser: {
        email: 'test.user@example.com',
        password: 'Test123!',
        firstName: 'John',
        lastName: 'Doe'
      }
    }
  },
  
  // Global settings
  retries: {
    runMode: 2,
    openMode: 0
  },
  
  // Component testing (if needed)
  component: {
    devServer: {
      framework: 'vue',
      bundler: 'webpack',
    },
  },
})
