import HomePage from '../support/page-objects/HomePage'
import LoginPage from '../support/page-objects/LoginPage'
import RegistrationPage from '../support/page-objects/RegistrationPage'

describe('User Registration Flow', () => {
  let homePage, loginPage, registrationPage
  let testUser
  
  beforeEach(() => {
    homePage = new HomePage()
    loginPage = new LoginPage()
    registrationPage = new RegistrationPage()
    
    // Generate unique test user data for each test
    testUser = registrationPage.generateUserData()
    
    // Visit homepage
    homePage.visit().waitForPageLoad()
  })
  
  describe('Mandatory Registration Flow Tests', () => {
    it('Should successfully register a new user with valid details using CSS selectors', () => {
      cy.log('**Test: Successful user registration with CSS selectors**')
      
      // Step 1: Navigate to registration page
      homePage.clickSignIn()
      loginPage.verifyLoginPage()
      loginPage.clickCreateAccount()
      
      // Step 2: Verify registration page
      registrationPage.verifyRegistrationPage()
      
      // Step 3: Fill registration form and submit
      registrationPage.register(testUser)
      
      // Step 4: Verify successful registration
      registrationPage.verifySuccessfulRegistration()
      
      // Additional verification - check if user is logged in
      cy.get('.account').should('be.visible')
      cy.url().should('not.contain', 'create_account')
      
      cy.takeScreenshot('successful-registration-css')
    })
    
    it('Should successfully register a new user with valid details using XPath selectors', () => {
      cy.log('**Test: Successful user registration with XPath selectors**')
      
      // Step 1: Navigate to registration page using XPath
      homePage.clickSignInXPath()
      loginPage.verifyLoginPageXPath()
      loginPage.clickCreateAccountXPath()
      
      // Step 2: Verify registration page using XPath
      registrationPage.verifyRegistrationPageXPath()
      
      // Step 3: Fill registration form using XPath and submit
      registrationPage.registerXPath(testUser)
      
      // Step 4: Verify successful registration
      registrationPage.verifySuccessfulRegistration()
      
      // Additional verification - check if user is logged in
      cy.get('.account').should('be.visible')
      cy.url().should('not.contain', 'create_account')
      
      cy.takeScreenshot('successful-registration-xpath')
    })
    
    it('Should validate mandatory fields are required', () => {
      cy.log('**Test: Validate mandatory field requirements**')
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      registrationPage.verifyRegistrationPage()
      
      // Try to submit empty form
      registrationPage.clickSave()
      
      // Verify validation errors are displayed
      cy.get('.alert.alert-danger').should('be.visible')
        .and('contain.text', 'required')
      
      cy.takeScreenshot('mandatory-fields-validation')
    })
  })
  
  describe('Registration Validation and Edge Cases', () => {
    it('Should validate email format requirements', () => {
      cy.log('**Test: Email format validation**')
      
      const invalidEmails = ['invalid-email', 'test@', '@domain.com', 'test..test@domain.com']
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      invalidEmails.forEach((email, index) => {
        // Fill form with invalid email
        const testData = { ...testUser, email }
        
        registrationPage.selectMrTitle()
        registrationPage.enterFirstName(testData.firstName)
        registrationPage.enterLastName(testData.lastName)
        registrationPage.enterEmail(testData.email)
        registrationPage.enterPassword(testData.password)
        registrationPage.checkCustomerDataPrivacy()
        registrationPage.checkAgreement()
        
        // Try to submit
        registrationPage.clickSave()
        
        // Verify validation error
        cy.get('.alert, .form-control-comment').should('be.visible')
        
        // Clear form for next iteration
        if (index < invalidEmails.length - 1) {
          registrationPage.clearAllFields()
        }
      })
      
      cy.takeScreenshot('email-validation-errors')
    })
    
    it('Should validate password strength requirements', () => {
      cy.log('**Test: Password strength validation**')
      
      const weakPasswords = ['123', 'password', 'abc']
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      weakPasswords.forEach((password, index) => {
        // Fill form with weak password
        const testData = { ...testUser, password }
        
        registrationPage.selectMrTitle()
        registrationPage.enterFirstName(testData.firstName)
        registrationPage.enterLastName(testData.lastName)
        registrationPage.enterEmail(testData.email)
        registrationPage.enterPassword(testData.password)
        registrationPage.checkCustomerDataPrivacy()
        registrationPage.checkAgreement()
        
        // Try to submit
        registrationPage.clickSave()
        
        // Verify validation error
        cy.get('.alert, .form-control-comment').should('be.visible')
        
        // Clear form for next iteration
        if (index < weakPasswords.length - 1) {
          registrationPage.clearAllFields()
        }
      })
      
      cy.takeScreenshot('password-validation-errors')
    })
    
    it('Should prevent registration with already existing email', () => {
      cy.log('**Test: Duplicate email prevention**')
      
      // First registration
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      registrationPage.register(testUser)
      registrationPage.verifySuccessfulRegistration()
      
      // Logout
      cy.get('.logout').click()
      
      // Try to register with same email
      homePage.visit()
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      // Use same email
      registrationPage.register(testUser)
      
      // Verify error message
      cy.get('.alert.alert-danger').should('be.visible')
        .and('contain.text', 'already')
      
      cy.takeScreenshot('duplicate-email-error')
    })
    
    it('Should validate terms and conditions agreement requirement', () => {
      cy.log('**Test: Terms and conditions validation**')
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      // Fill form without checking agreements
      registrationPage.selectMrTitle()
      registrationPage.enterFirstName(testUser.firstName)
      registrationPage.enterLastName(testUser.lastName)
      registrationPage.enterEmail(testUser.email)
      registrationPage.enterPassword(testUser.password)
      // Note: NOT checking required agreements
      
      // Try to submit
      registrationPage.clickSave()
      
      // Verify validation error
      cy.get('.alert.alert-danger').should('be.visible')
      
      cy.takeScreenshot('terms-agreement-validation')
    })
    
    it('Should validate special characters in name fields', () => {
      cy.log('**Test: Special characters in name fields**')
      
      const invalidNames = ['John123', 'Jane@Doe', 'Test#User']
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      invalidNames.forEach((name, index) => {
        // Test invalid first name
        registrationPage.selectMrTitle()
        registrationPage.enterFirstName(name)
        registrationPage.enterLastName(testUser.lastName)
        registrationPage.enterEmail(testUser.email)
        registrationPage.enterPassword(testUser.password)
        registrationPage.checkCustomerDataPrivacy()
        registrationPage.checkAgreement()
        
        // Try to submit
        registrationPage.clickSave()
        
        // Verify validation error
        cy.get('.alert, .form-control-comment').should('exist')
        
        if (index < invalidNames.length - 1) {
          registrationPage.clearAllFields()
        }
      })
      
      cy.takeScreenshot('name-validation-errors')
    })
    
    it('Should handle registration form with all optional fields filled', () => {
      cy.log('**Test: Registration with all optional fields**')
      
      const completeUser = {
        ...testUser,
        birthDate: '01/01/1990',
        receiveOffers: true,
        newsletter: true
      }
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      // Fill complete form
      registrationPage.register(completeUser)
      
      // Verify successful registration
      registrationPage.verifySuccessfulRegistration()
      
      cy.takeScreenshot('complete-registration-form')
    })
  })
  
  describe('Cross-Browser and Responsive Tests', () => {
    it('Should work correctly on mobile viewport', () => {
      cy.log('**Test: Mobile viewport registration**')
      
      // Set mobile viewport
      cy.viewport('iphone-x')
      
      // Navigate and register
      homePage.visit()
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      registrationPage.register(testUser)
      
      // Verify successful registration
      registrationPage.verifySuccessfulRegistration()
      
      cy.takeScreenshot('mobile-registration')
    })
    
    it('Should work correctly on tablet viewport', () => {
      cy.log('**Test: Tablet viewport registration**')
      
      // Set tablet viewport
      cy.viewport('ipad-2')
      
      // Navigate and register
      homePage.visit()
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      registrationPage.register(testUser)
      
      // Verify successful registration
      registrationPage.verifySuccessfulRegistration()
      
      cy.takeScreenshot('tablet-registration')
    })
  })
  
  describe('Accessibility and UX Tests', () => {
    it('Should have accessible form labels and structure', () => {
      cy.log('**Test: Form accessibility**')
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      // Check for proper form labels
      cy.get('#field-firstname').should('have.attr', 'required')
      cy.get('#field-lastname').should('have.attr', 'required')
      cy.get('#field-email').should('have.attr', 'required')
      cy.get('#field-password').should('have.attr', 'required')
      
      // Check for form structure
      cy.get('#customer-form').should('exist')
      
      cy.takeScreenshot('form-accessibility')
    })
    
    it('Should provide clear validation feedback', () => {
      cy.log('**Test: Validation feedback clarity**')
      
      // Navigate to registration page
      homePage.clickSignIn()
      loginPage.clickCreateAccount()
      
      // Test field-by-field validation
      registrationPage.enterEmail('invalid-email')
      registrationPage.clickSave()
      
      // Verify specific validation messages
      cy.get('.form-control-comment, .alert').should('be.visible')
      
      cy.takeScreenshot('validation-feedback')
    })
  })
  
  after(() => {
    // Clean up - could add data cleanup logic here if needed
    cy.log('Registration tests completed')
  })
})
