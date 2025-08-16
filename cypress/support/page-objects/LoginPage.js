class LoginPage {
  constructor() {
    // Updated CSS Selectors for current PrestaShop demo
    this.selectors = {
      emailInput: 'input[name="email"], #field-email, input[type="email"]',
      passwordInput: 'input[name="password"], #field-password, input[type="password"]',
      signInButton: 'button[type="submit"], #submit-login, .btn-primary',
      createAccountLink: '.no-account a, a[href*="create"], a[data-link-action="display-register-form"]',
      forgotPasswordLink: '.forgot-password a, a[href*="password-recovery"]',
      errorAlert: '.alert.alert-danger, .help-block, .form-control-comment',
      pageTitle: 'h1, .page-header h1',
      accountInfo: '.account, .user-info, .header-nav'
    }
    
    // Updated XPath Selectors
    this.xpaths = {
      emailInput: "//input[@name='email' or @id='field-email' or @type='email']",
      passwordInput: "//input[@name='password' or @id='field-password' or @type='password']",
      signInButton: "//button[@type='submit' or @id='submit-login' or contains(@class, 'btn-primary')]",
      createAccountLink: "//a[contains(text(), 'No account') or contains(@href, 'create') or @data-link-action='display-register-form']",
      errorMessage: "//div[contains(@class, 'alert-danger')] | //span[contains(@class, 'form-control-comment')]",
      pageHeading: "//h1[contains(text(), 'Log in') or contains(text(), 'Sign in')]"
    }
  }
  
  visit() {
    cy.visit('/login');
    this.waitForPageLoad();
    return this;
  }
  
  waitForPageLoad() {
    cy.get('body').should('be.visible');
    cy.wait(2000);
    return this;
  }
  
  enterEmail(email) {
    cy.logStep(`Entering email: ${email}`);
    cy.get(this.selectors.emailInput).should('be.visible').clear().type(email);
    return this;
  }
  
  enterPassword(password) {
    cy.logStep('Entering password');
    cy.get(this.selectors.passwordInput).should('be.visible').clear().type(password);
    return this;
  }
  
  clickSignIn() {
    cy.logStep('Clicking Sign In button');
    cy.get(this.selectors.signInButton).should('be.visible').click();
    cy.wait(3000);
    return this;
  }
  
  login(email, password) {
    cy.logStep(`Performing complete login for: ${email}`);
    this.enterEmail(email);
    this.enterPassword(password);
    this.clickSignIn();
    return this;
  }
  
  clickCreateAccount() {
    cy.logStep('Clicking Create Account link');
    cy.get(this.selectors.createAccountLink).should('be.visible').click();
    cy.wait(2000);
    return this;
  }
  
  clickCreateAccountXPath() {
    cy.logStep('Clicking Create Account link using XPath');
    cy.xpath(this.xpaths.createAccountLink).should('be.visible').click();
    cy.wait(2000);
    return this;
  }
  
  verifyLoginPage() {
    cy.get(this.selectors.emailInput).should('be.visible');
    cy.get(this.selectors.passwordInput).should('be.visible');
    cy.url().should('contain', 'login');
    return this;
  }
  
  verifyLoginPageXPath() {
    cy.xpath(this.xpaths.emailInput).should('be.visible');
    cy.xpath(this.xpaths.passwordInput).should('be.visible');
    return this;
  }
  
  verifySuccessfulLogin() {
    cy.url().should('not.contain', 'login');
    cy.get(this.selectors.accountInfo, { timeout: 10000 }).should('be.visible');
    return this;
  }
  
  verifyInvalidCredentials() {
    cy.get(this.selectors.errorAlert).should('be.visible');
    return this;
  }
}

export default LoginPage;
