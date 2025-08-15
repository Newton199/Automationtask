class LoginPage {
  constructor() {
    // CSS Selectors
    this.selectors = {
      emailInput: '#field-email',
      passwordInput: '#field-password',
      signInButton: '#submit-login',
      createAccountLink: '.no-account a',
      forgotPasswordLink: '.forgot-password a',
      showPasswordCheckbox: '.input-group-btn input[type="checkbox"]',
      errorAlert: '.alert.alert-danger',
      socialLoginGoogle: '.google',
      socialLoginFacebook: '.facebook',
      rememberMeCheckbox: 'input[name="remember_me"]',
      pageTitle: 'h1',
      // Fallback selectors
      emailInputAlt: 'input[type="email"]',
      passwordInputAlt: 'input[type="password"]',
      signInButtonAlt: 'button[type="submit"]',
      errorAlertAlt: '.alert',
      accountInfo: '.account'
    }
    
    // XPath Selectors
    this.xpaths = {
      emailInput: "//input[@name='email']",
      passwordInput: "//input[@name='password']",
      signInButton: "//button[@id='submit-login' and contains(text(), 'Sign in')]",
      createAccountLink: "//a[contains(text(), 'No account? Create one here')]",
      forgotPasswordLink: "//a[contains(text(), 'Forgot your password?')]",
      errorMessage: "//div[contains(@class, 'alert-danger')]//li",
      showPassword: "//span[contains(@class, 'show-password')]",
      loginForm: "//form[@id='login-form']",
      pageHeading: "//h1[contains(text(), 'Log in to your account')]",
      rememberMe: "//input[@name='remember_me']",
      backToLogin: "//a[contains(text(), 'Back to login')]"
    }
  }
  
  // Navigation methods
  visit() {
    cy.visit('/login')
    return this
  }
  
  // Login functionality
  enterEmail(email) {
    cy.logStep(`Entering email: ${email}`)
    // Try primary selector first, then fallback
    cy.get('body').then($body => {
      if ($body.find(this.selectors.emailInput).length > 0) {
        cy.get(this.selectors.emailInput).should('be.visible').clear().type(email)
      } else {
        cy.get(this.selectors.emailInputAlt).should('be.visible').clear().type(email)
      }
    })
    return this
  }
  
  enterEmailXPath(email) {
    cy.logStep(`Entering email using XPath: ${email}`)
    cy.xpath(this.xpaths.emailInput).should('be.visible').clear().type(email)
    return this
  }
  
  enterPassword(password) {
    cy.logStep('Entering password')
    cy.get(this.selectors.passwordInput).should('be.visible').clear().type(password)
    return this
  }
  
  enterPasswordXPath(password) {
    cy.logStep('Entering password using XPath')
    cy.xpath(this.xpaths.passwordInput).should('be.visible').clear().type(password)
    return this
  }
  
  clickSignIn() {
    cy.logStep('Clicking Sign In button')
    cy.get(this.selectors.signInButton).should('be.visible').click()
    return this
  }
  
  clickSignInXPath() {
    cy.logStep('Clicking Sign In button using XPath')
    cy.xpath(this.xpaths.signInButton).should('be.visible').click()
    return this
  }
  
  // Complete login flow
  login(email, password) {
    cy.logStep(`Performing complete login for: ${email}`)
    this.enterEmail(email)
    this.enterPassword(password)
    this.clickSignIn()
    return this
  }
  
  loginXPath(email, password) {
    cy.logStep(`Performing complete login using XPath for: ${email}`)
    this.enterEmailXPath(email)
    this.enterPasswordXPath(password)
    this.clickSignInXPath()
    return this
  }
  
  // Registration navigation
  clickCreateAccount() {
    cy.logStep('Clicking Create Account link')
    cy.get(this.selectors.createAccountLink).should('be.visible').click()
    return this
  }
  
  clickCreateAccountXPath() {
    cy.logStep('Clicking Create Account link using XPath')
    cy.xpath(this.xpaths.createAccountLink).should('be.visible').click()
    return this
  }
  
  // Password recovery
  clickForgotPassword() {
    cy.logStep('Clicking Forgot Password link')
    cy.get(this.selectors.forgotPasswordLink).should('be.visible').click()
    return this
  }
  
  clickForgotPasswordXPath() {
    cy.logStep('Clicking Forgot Password link using XPath')
    cy.xpath(this.xpaths.forgotPasswordLink).should('be.visible').click()
    return this
  }
  
  // Additional options
  checkRememberMe() {
    cy.logStep('Checking Remember Me checkbox')
    cy.get(this.selectors.rememberMeCheckbox).check()
    return this
  }
  
  toggleShowPassword() {
    cy.logStep('Toggling show password')
    cy.get(this.selectors.showPasswordCheckbox).click()
    return this
  }
  
  // Verification methods
  verifyLoginPage() {
    cy.logStep('Verifying login page elements')
    cy.get(this.selectors.emailInput).should('be.visible')
    cy.get(this.selectors.passwordInput).should('be.visible')
    cy.get(this.selectors.signInButton).should('be.visible')
    cy.get(this.selectors.createAccountLink).should('be.visible')
    return this
  }
  
  verifyLoginPageXPath() {
    cy.logStep('Verifying login page elements using XPath')
    cy.xpath(this.xpaths.emailInput).should('be.visible')
    cy.xpath(this.xpaths.passwordInput).should('be.visible')
    cy.xpath(this.xpaths.signInButton).should('be.visible')
    cy.xpath(this.xpaths.createAccountLink).should('be.visible')
    return this
  }
  
  verifyErrorMessage(expectedMessage) {
    cy.logStep(`Verifying error message: ${expectedMessage}`)
    cy.get(this.selectors.errorAlert).should('be.visible')
      .and('contain.text', expectedMessage)
    return this
  }
  
  verifyErrorMessageXPath(expectedMessage) {
    cy.logStep(`Verifying error message using XPath: ${expectedMessage}`)
    cy.xpath(this.xpaths.errorMessage).should('be.visible')
      .and('contain.text', expectedMessage)
    return this
  }
  
  verifyPageTitle() {
    cy.logStep('Verifying login page title')
    cy.xpath(this.xpaths.pageHeading).should('be.visible')
      .and('contain.text', 'Log in to your account')
    return this
  }
  
  verifySuccessfulLogin() {
    cy.logStep('Verifying successful login')
    cy.url().should('not.contain', '/login')
    cy.get('.account').should('be.visible')
    return this
  }
  
  // Error handling
  verifyInvalidCredentials() {
    cy.logStep('Verifying invalid credentials error')
    cy.get(this.selectors.errorAlert).should('be.visible')
      .and('contain.text', 'Authentication failed')
    return this
  }
  
  verifyEmptyFieldErrors() {
    cy.logStep('Verifying empty field validation errors')
    cy.get(this.selectors.errorAlert).should('be.visible')
    return this
  }
  
  // Utility methods
  waitForPageLoad() {
    cy.waitForPageLoad()
    return this
  }
  
  clearForm() {
    cy.logStep('Clearing login form')
    cy.get(this.selectors.emailInput).clear()
    cy.get(this.selectors.passwordInput).clear()
    return this
  }
}

export default LoginPage
