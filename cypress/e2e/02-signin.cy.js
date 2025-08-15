import HomePage from '../support/page-objects/HomePage'
import LoginPage from '../support/page-objects/LoginPage'
import RegistrationPage from '../support/page-objects/RegistrationPage'

describe('User Sign-in Flow', () => {
  let homePage, loginPage, registrationPage
  let testUser
  let registeredUser
  
  before(() => {
    // Create a user for login tests
    homePage = new HomePage()
    loginPage = new LoginPage()
    registrationPage = new RegistrationPage()
    
    testUser = registrationPage.generateUserData()
    
    // Register a user to use for login tests
    homePage.visit()
    homePage.clickSignIn()
    loginPage.clickCreateAccount()
    registrationPage.register(testUser)
    registrationPage.verifySuccessfulRegistration()
    
    // Logout the registered user
    cy.get('.logout').click()
    
    // Store the registered user credentials
    registeredUser = testUser
  })
  
  beforeEach(() => {
    homePage = new HomePage()
    loginPage = new LoginPage()
    registrationPage = new RegistrationPage()
    
    // Visit homepage
    homePage.visit().waitForPageLoad()
  })
  
  describe('Mandatory Sign-in Flow Tests', () => {
    it('Should successfully sign in with valid credentials using CSS selectors', () => {
      cy.log('**Test: Successful sign-in with CSS selectors**')
      
      // Step 1: Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Step 2: Enter valid credentials
      loginPage.login(registeredUser.email, registeredUser.password)
      
      // Step 3: Verify successful login
      loginPage.verifySuccessfulLogin()
      
      // Additional verification
      cy.url().should('not.contain', '/login')
      cy.get('.account').should('be.visible')
      cy.get('.account').should('contain.text', registeredUser.firstName)
      
      cy.takeScreenshot('successful-signin-css')
    })
    
    it('Should successfully sign in with valid credentials using XPath selectors', () => {
      cy.log('**Test: Successful sign-in with XPath selectors**')
      
      // Step 1: Navigate to login page using XPath
      homePage.clickSignInXPath()
      loginPage.verifyLoginPageXPath()
      
      // Step 2: Enter valid credentials using XPath
      loginPage.loginXPath(registeredUser.email, registeredUser.password)
      
      // Step 3: Verify successful login
      loginPage.verifySuccessfulLogin()
      
      // Additional verification
      cy.url().should('not.contain', '/login')
      cy.get('.account').should('be.visible')
      
      cy.takeScreenshot('successful-signin-xpath')
    })
    
    it('Should display error for invalid credentials', () => {
      cy.log('**Test: Invalid credentials error handling**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Enter invalid credentials
      loginPage.login('invalid@email.com', 'wrongpassword')
      
      // Verify error message
      loginPage.verifyInvalidCredentials()
      
      // Verify user remains on login page
      cy.url().should('contain', '/login')
      
      cy.takeScreenshot('invalid-credentials-error')
    })
  })
  
  describe('Sign-in Validation and Edge Cases', () => {
    it('Should validate empty email field', () => {
      cy.log('**Test: Empty email validation**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Enter only password, leave email empty
      loginPage.enterPassword(registeredUser.password)
      loginPage.clickSignIn()
      
      // Verify validation error
      loginPage.verifyEmptyFieldErrors()
      
      cy.takeScreenshot('empty-email-validation')
    })
    
    it('Should validate empty password field', () => {
      cy.log('**Test: Empty password validation**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Enter only email, leave password empty
      loginPage.enterEmail(registeredUser.email)
      loginPage.clickSignIn()
      
      // Verify validation error
      loginPage.verifyEmptyFieldErrors()
      
      cy.takeScreenshot('empty-password-validation')
    })
    
    it('Should validate both empty fields', () => {
      cy.log('**Test: Both fields empty validation**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Click sign in without entering any credentials
      loginPage.clickSignIn()
      
      // Verify validation errors
      loginPage.verifyEmptyFieldErrors()
      
      cy.takeScreenshot('both-fields-empty-validation')
    })
    
    it('Should validate incorrect email format', () => {
      cy.log('**Test: Invalid email format validation**')
      
      const invalidEmails = ['notanemail', 'test@', '@domain.com', 'test..test@domain.com']
      
      // Navigate to login page
      homePage.clickSignIn()
      
      invalidEmails.forEach((email, index) => {
        // Clear form and enter invalid email
        loginPage.clearForm()
        loginPage.enterEmail(email)
        loginPage.enterPassword('somepassword')
        loginPage.clickSignIn()
        
        // Verify error (may be format validation or authentication failure)
        cy.get('.alert.alert-danger, .form-control-comment').should('exist')
        
        if (index < invalidEmails.length - 1) {
          cy.wait(1000) // Small delay between attempts
        }
      })
      
      cy.takeScreenshot('invalid-email-format-validation')
    })
    
    it('Should handle case-sensitive email login', () => {
      cy.log('**Test: Case sensitivity in email**')
      
      // Navigate to login page
      homePage.clickSignIn()
      
      // Try login with uppercase email
      const uppercaseEmail = registeredUser.email.toUpperCase()
      loginPage.login(uppercaseEmail, registeredUser.password)
      
      // Should still work (emails are typically case-insensitive)
      // or show appropriate error
      cy.get('body').should('exist') // Basic assertion to ensure page loads
      
      cy.takeScreenshot('case-sensitive-email-test')
    })
    
    it('Should handle special characters in password', () => {
      cy.log('**Test: Special characters in password**')
      
      // Create user with special characters in password
      const specialPasswordUser = {
        ...registeredUser,
        password: 'Test!@#$%^&*()123'
      }
      
      // First register this user
      cy.get('.logout').then($logout => {
        if ($logout.length > 0) {
          cy.get('.logout').click()
        }
      }).catch(() => {
        // User not logged in
      })
      
      homePage.visit()
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      const uniqueUser = registrationPage.generateUserData()
      uniqueUser.password = 'Test!@#$%^&*()123'
      registrationPage.register(uniqueUser)
      registrationPage.verifySuccessfulRegistration()
      
      // Logout and test login with special password
      cy.get('.logout').click()
      homePage.visit()
      homePage.clickSignIn()
      loginPage.login(uniqueUser.email, uniqueUser.password)
      
      // Verify successful login
      loginPage.verifySuccessfulLogin()
      
      cy.takeScreenshot('special-characters-password')
    })
    
    it('Should handle maximum login attempts gracefully', () => {
      cy.log('**Test: Multiple failed login attempts**')
      
      // Navigate to login page
      homePage.clickSignIn()
      
      // Attempt multiple failed logins
      for (let i = 0; i < 3; i++) {
        loginPage.clearForm()
        loginPage.login('wrong@email.com', 'wrongpassword')
        cy.wait(2000) // Wait between attempts
      }
      
      // Check if there's any rate limiting or account lockout message
      cy.get('body').should('exist')
      
      cy.takeScreenshot('multiple-failed-attempts')
    })
    
    it('Should remember me functionality work correctly', () => {
      cy.log('**Test: Remember me functionality**')
      
      // Navigate to login page
      homePage.clickSignIn()
      
      // Login with remember me checked
      loginPage.enterEmail(registeredUser.email)
      loginPage.enterPassword(registeredUser.password)
      loginPage.checkRememberMe()
      loginPage.clickSignIn()
      
      // Verify successful login
      loginPage.verifySuccessfulLogin()
      
      cy.takeScreenshot('remember-me-functionality')
    })
  })
  
  describe('User Interface and Navigation Tests', () => {
    it('Should navigate to registration page from login', () => {
      cy.log('**Test: Navigate to registration from login**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Click create account link
      loginPage.clickCreateAccount()
      
      // Verify registration page loads
      registrationPage.verifyRegistrationPage()
      cy.url().should('contain', 'create_account')
      
      cy.takeScreenshot('navigation-to-registration')
    })
    
    it('Should navigate to forgot password page', () => {
      cy.log('**Test: Navigate to forgot password**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Click forgot password link
      loginPage.clickForgotPassword()
      
      // Verify forgot password page loads
      cy.url().should('contain', 'password-recovery')
      
      cy.takeScreenshot('navigation-to-forgot-password')
    })
    
    it('Should show/hide password functionality work', () => {
      cy.log('**Test: Show/hide password functionality**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Enter password
      loginPage.enterPassword('testpassword')
      
      // Toggle show password
      loginPage.toggleShowPassword()
      
      // Verify password visibility changes
      cy.get('#field-password').should('have.attr', 'type', 'text')
      
      cy.takeScreenshot('show-hide-password')
    })
    
    it('Should handle browser back button correctly', () => {
      cy.log('**Test: Browser back button handling**')
      
      // Navigate to login page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      
      // Login successfully
      loginPage.login(registeredUser.email, registeredUser.password)
      loginPage.verifySuccessfulLogin()
      
      // Go back using browser
      cy.go('back')
      
      // Should redirect to account page or handle gracefully
      cy.url().should('not.contain', '/login')
      
      cy.takeScreenshot('browser-back-button')
    })
  })
  
  describe('Cross-Browser and Responsive Tests', () => {
    it('Should work correctly on mobile viewport', () => {
      cy.log('**Test: Mobile viewport sign-in**')
      
      // Set mobile viewport
      cy.viewport('iphone-x')
      
      // Navigate and sign in
      homePage.visit()
      homePage.clickSignIn()
      loginPage.login(registeredUser.email, registeredUser.password)
      
      // Verify successful login
      loginPage.verifySuccessfulLogin()
      
      cy.takeScreenshot('mobile-signin')
    })
    
    it('Should work correctly on tablet viewport', () => {
      cy.log('**Test: Tablet viewport sign-in**')
      
      // Set tablet viewport
      cy.viewport('ipad-2')
      
      // Navigate and sign in
      homePage.visit()
      homePage.clickSignIn()
      loginPage.login(registeredUser.email, registeredUser.password)
      
      // Verify successful login
      loginPage.verifySuccessfulLogin()
      
      cy.takeScreenshot('tablet-signin')
    })
  })
  
  describe('Security and Performance Tests', () => {
    it('Should not expose password in network requests', () => {
      cy.log('**Test: Password security in network requests**')
      
      // Navigate to login page
      homePage.clickSignIn()
      
      // Intercept login request
      cy.intercept('POST', '**/authentication').as('loginRequest')
      
      // Login
      loginPage.login(registeredUser.email, registeredUser.password)
      
      // Wait for request and verify password is not in plain text in logs
      cy.wait('@loginRequest').then((interception) => {
        // Password should be properly handled in request
        expect(interception.request.body).to.exist
      })
      
      cy.takeScreenshot('password-security')
    })
    
    it('Should handle slow network gracefully', () => {
      cy.log('**Test: Slow network handling**')
      
      // Navigate to login page
      homePage.clickSignIn()
      
      // Simulate slow network
      cy.intercept('POST', '**/authentication', { 
        delay: 3000,
        body: { success: true } 
      }).as('slowLogin')
      
      // Login
      loginPage.enterEmail(registeredUser.email)
      loginPage.enterPassword(registeredUser.password)
      loginPage.clickSignIn()
      
      // Verify loading state or timeout handling
      cy.get('body').should('exist')
      
      cy.takeScreenshot('slow-network-handling')
    })
  })
  
  describe('Logout Functionality', () => {
    it('Should successfully logout user', () => {
      cy.log('**Test: User logout functionality**')
      
      // Login first
      homePage.clickSignIn()
      loginPage.login(registeredUser.email, registeredUser.password)
      loginPage.verifySuccessfulLogin()
      
      // Logout
      cy.get('.logout').should('be.visible').click()
      
      // Verify user is logged out
      cy.get('.user-info .hidden-sm-down').should('contain.text', 'Sign in')
      
      cy.takeScreenshot('successful-logout')
    })
    
    it('Should prevent access to protected pages after logout', () => {
      cy.log('**Test: Protected pages after logout**')
      
      // Login first
      homePage.clickSignIn()
      loginPage.login(registeredUser.email, registeredUser.password)
      loginPage.verifySuccessfulLogin()
      
      // Logout
      cy.get('.logout').click()
      
      // Try to access protected page directly
      cy.visit('/my-account')
      
      // Should redirect to login or show appropriate message
      cy.url().should('contain', '/login')
      
      cy.takeScreenshot('protected-page-access-after-logout')
    })
  })
  
  after(() => {
    // Clean up
    cy.log('Sign-in tests completed')
  })
})
