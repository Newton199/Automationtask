const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demo.prestashop.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 60000,
    requestTimeout: 30000,
    responseTimeout: 30000,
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
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
      });
    },
    
    env: {
      testUser: {
        email: `testuser${Date.now()}@example.com`,
        password: 'Test123!',
        firstName: 'John',
        lastName: 'Doe'
      },
      guestUser: {
        email: `guest${Date.now()}@example.com`,
        firstName: 'Guest',
        lastName: 'User'
      },
      addressInfo: {
        address: '123 Test Street',
        city: 'Test City',
        postalCode: '12345',
        country: 'United States'
      }
    }
  },
  
  retries: {
    runMode: 3,
    openMode: 0
  },
  
  component: {
    devServer: {
      framework: 'vue',
      bundler: 'webpack',
    },
  },
});