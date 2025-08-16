class RegistrationPage {
  constructor() {
    // CSS Selectors
    this.selectors = {
      // Personal Information
      socialTitleMr: 'input[name="id_gender"][value="1"]',
      socialTitleMrs: 'input[name="id_gender"][value="2"]',
      firstNameInput: 'input[name="firstname"]',
      lastNameInput: 'input[name="lastname"]',
      emailInput: 'input[name="email"]',
      passwordInput: 'input[name="password"]',
      birthDateInput: 'input[name="birthday"]',
      
      // Options
      receiveOffersCheckbox: 'input[name="optin"]',
      customerDataPrivacyCheckbox: 'input[name="customer_privacy"]',
      agreementCheckbox: 'input[name="psgdpr"]',
      newsletterCheckbox: 'input[name="newsletter"]',
      
      // Submit
      saveButton: 'button[type="submit"]',
      submitButton: 'button[data-link-action="save-customer"]',
      
      // Navigation
      backToLoginLink: '.no-account a',
      
      // Validation
      errorAlert: '.alert.alert-danger',
      errorMessages: '.help-block',
      successMessage: '.alert.alert-success',
      
      // Form
      customerForm: '#customer-form',
      
      // Fallback selectors
      firstNameInputAlt: '#field-firstname',
      lastNameInputAlt: '#field-lastname',
      emailInputAlt: '#field-email',
      passwordInputAlt: '#field-password',
      saveButtonAlt: '#customer-form .btn.btn-primary'
    }
    
    // XPath Selectors
    this.xpaths = {
      // Social titles
      mrTitle: "//input[@id='field-id_gender-1']",
      mrsTitle: "//input[@id='field-id_gender-2']",
      
      // Personal info fields
      firstName: "//input[@name='firstname']",
      lastName: "//input[@name='lastname']",
      email: "//input[@name='email']",
      password: "//input[@name='password']",
      birthDate: "//input[@name='birthday']",
      
      // Checkboxes
      offers: "//input[@name='optin']",
      privacy: "//input[@name='customer_privacy']",
      agreement: "//input[@name='psgdpr']",
      newsletter: "//input[@name='newsletter']",
      
      // Buttons
      saveAccount: "//button[contains(@class, 'btn-primary') and contains(text(), 'Save')]",
      createAccount: "//button[@data-link-action='save-customer']",
      
      // Messages
      errorMessage: "//div[contains(@class, 'alert-danger')]//li",
      successMessage: "//div[contains(@class, 'alert-success')]",
      fieldError: "//span[contains(@class, 'form-control-comment')]",
      
      // Navigation
      backToLogin: "//a[contains(text(), 'Already have an account?')]",
      
      // Page elements
      pageHeading: "//h1[contains(text(), 'Create an account')]",
      personalInfoSection: "//section[contains(@class, 'register-form')]",
      mandatoryFields: "//*[contains(text(), 'Required field')]"
    }
  }
  
  // Navigation methods
  visit() {
    cy.visit('/login?create_account=1')
    return this
  }
  
  // Personal Information methods
  selectMrTitle() {
    cy.logStep('Selecting Mr. title')
    cy.get(this.selectors.socialTitleMr).check()
    return this
  }
  
  selectMrTitleXPath() {
    cy.logStep('Selecting Mr. title using XPath')
    cy.xpath(this.xpaths.mrTitle).check()
    return this
  }
  
  selectMrsTitle() {
    cy.logStep('Selecting Mrs. title')
    cy.get(this.selectors.socialTitleMrs).check()
    return this
  }
  
  selectMrsTitleXPath() {
    cy.logStep('Selecting Mrs. title using XPath')
    cy.xpath(this.xpaths.mrsTitle).check()
    return this
  }
  
  enterFirstName(firstName) {
    cy.logStep(`Entering first name: ${firstName}`)
    cy.get(this.selectors.firstNameInput).should('be.visible').clear().type(firstName)
    return this
  }
  
  enterFirstNameXPath(firstName) {
    cy.logStep(`Entering first name using XPath: ${firstName}`)
    cy.xpath(this.xpaths.firstName).should('be.visible').clear().type(firstName)
    return this
  }
  
  enterLastName(lastName) {
    cy.logStep(`Entering last name: ${lastName}`)
    cy.get(this.selectors.lastNameInput).should('be.visible').clear().type(lastName)
    return this
  }
  
  enterLastNameXPath(lastName) {
    cy.logStep(`Entering last name using XPath: ${lastName}`)
    cy.xpath(this.xpaths.lastName).should('be.visible').clear().type(lastName)
    return this
  }
  
  enterEmail(email) {
    cy.logStep(`Entering email: ${email}`)
    cy.get(this.selectors.emailInput).should('be.visible').clear().type(email)
    return this
  }
  
  enterEmailXPath(email) {
    cy.logStep(`Entering email using XPath: ${email}`)
    cy.xpath(this.xpaths.email).should('be.visible').clear().type(email)
    return this
  }
  
  enterPassword(password) {
    cy.logStep('Entering password')
    cy.get(this.selectors.passwordInput).should('be.visible').clear().type(password)
    return this
  }
  
  enterPasswordXPath(password) {
    cy.logStep('Entering password using XPath')
    cy.xpath(this.xpaths.password).should('be.visible').clear().type(password)
    return this
  }
  
  enterBirthDate(date) {
    cy.logStep(`Entering birth date: ${date}`)
    cy.get(this.selectors.birthDateInput).should('be.visible').clear().type(date)
    return this
  }
  
  enterBirthDateXPath(date) {
    cy.logStep(`Entering birth date using XPath: ${date}`)
    cy.xpath(this.xpaths.birthDate).should('be.visible').clear().type(date)
    return this
  }
  
  // Checkbox methods
  checkReceiveOffers() {
    cy.logStep('Checking receive offers checkbox')
    cy.get(this.selectors.receiveOffersCheckbox).check()
    return this
  }
  
  checkReceiveOffersXPath() {
    cy.logStep('Checking receive offers checkbox using XPath')
    cy.xpath(this.xpaths.offers).check()
    return this
  }
  
  checkCustomerDataPrivacy() {
    cy.logStep('Checking customer data privacy checkbox')
    cy.get(this.selectors.customerDataPrivacyCheckbox).check()
    return this
  }
  
  checkCustomerDataPrivacyXPath() {
    cy.logStep('Checking customer data privacy checkbox using XPath')
    cy.xpath(this.xpaths.privacy).check()
    return this
  }
  
  checkAgreement() {
    cy.logStep('Checking terms and conditions agreement')
    cy.get(this.selectors.agreementCheckbox).check()
    return this
  }
  
  checkAgreementXPath() {
    cy.logStep('Checking terms and conditions agreement using XPath')
    cy.xpath(this.xpaths.agreement).check()
    return this
  }
  
  checkNewsletter() {
    cy.logStep('Checking newsletter subscription')
    cy.get(this.selectors.newsletterCheckbox).check()
    return this
  }
  
  checkNewsletterXPath() {
    cy.logStep('Checking newsletter subscription using XPath')
    cy.xpath(this.xpaths.newsletter).check()
    return this
  }
  
  // Submit methods
  clickSave() {
    cy.logStep('Clicking Save button')
    cy.get(this.selectors.saveButton).should('be.visible').click()
    return this
  }
  
  clickSaveXPath() {
    cy.logStep('Clicking Save button using XPath')
    cy.xpath(this.xpaths.saveAccount).should('be.visible').click()
    return this
  }
  
  // Complete registration flow
  register(userInfo) {
    cy.logStep(`Performing complete registration for: ${userInfo.email}`)
    
    if (userInfo.title === 'Mr') {
      this.selectMrTitle()
    } else {
      this.selectMrsTitle()
    }
    
    this.enterFirstName(userInfo.firstName)
    this.enterLastName(userInfo.lastName)
    this.enterEmail(userInfo.email)
    this.enterPassword(userInfo.password)
    
    if (userInfo.birthDate) {
      this.enterBirthDate(userInfo.birthDate)
    }
    
    // Check required agreements
    this.checkCustomerDataPrivacy()
    this.checkAgreement()
    
    // Optional checkboxes
    if (userInfo.receiveOffers) {
      this.checkReceiveOffers()
    }
    if (userInfo.newsletter) {
      this.checkNewsletter()
    }
    
    this.clickSave()
    return this
  }
  
  registerXPath(userInfo) {
    cy.logStep(`Performing complete registration using XPath for: ${userInfo.email}`)
    
    if (userInfo.title === 'Mr') {
      this.selectMrTitleXPath()
    } else {
      this.selectMrsTitleXPath()
    }
    
    this.enterFirstNameXPath(userInfo.firstName)
    this.enterLastNameXPath(userInfo.lastName)
    this.enterEmailXPath(userInfo.email)
    this.enterPasswordXPath(userInfo.password)
    
    if (userInfo.birthDate) {
      this.enterBirthDateXPath(userInfo.birthDate)
    }
    
    // Check required agreements
    this.checkCustomerDataPrivacyXPath()
    this.checkAgreementXPath()
    
    // Optional checkboxes
    if (userInfo.receiveOffers) {
      this.checkReceiveOffersXPath()
    }
    if (userInfo.newsletter) {
      this.checkNewsletterXPath()
    }
    
    this.clickSaveXPath()
    return this
  }
  
  // Verification methods
  verifyRegistrationPage() {
    cy.logStep('Verifying registration page elements')
    cy.get(this.selectors.firstNameInput).should('be.visible')
    cy.get(this.selectors.lastNameInput).should('be.visible')
    cy.get(this.selectors.emailInput).should('be.visible')
    cy.get(this.selectors.passwordInput).should('be.visible')
    cy.get(this.selectors.saveButton).should('be.visible')
    return this
  }
  
  verifyRegistrationPageXPath() {
    cy.logStep('Verifying registration page elements using XPath')
    cy.xpath(this.xpaths.pageHeading).should('be.visible')
    cy.xpath(this.xpaths.firstName).should('be.visible')
    cy.xpath(this.xpaths.lastName).should('be.visible')
    cy.xpath(this.xpaths.email).should('be.visible')
    cy.xpath(this.xpaths.password).should('be.visible')
    return this
  }
  
  verifySuccessfulRegistration() {
    cy.logStep('Verifying successful registration')
    cy.url().should('not.contain', 'create_account=1')
    cy.get('.account').should('be.visible')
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
  
  verifyFieldValidation(field) {
    cy.logStep(`Verifying field validation for: ${field}`)
    cy.get(this.selectors.errorMessages).should('be.visible')
    return this
  }
  
  verifyMandatoryFields() {
    cy.logStep('Verifying mandatory field indicators')
    cy.xpath(this.xpaths.mandatoryFields).should('exist')
    return this
  }
  
  // Utility methods
  clearAllFields() {
    cy.logStep('Clearing all form fields')
    cy.get(this.selectors.firstNameInput).clear()
    cy.get(this.selectors.lastNameInput).clear()
    cy.get(this.selectors.emailInput).clear()
    cy.get(this.selectors.passwordInput).clear()
    cy.get(this.selectors.birthDateInput).clear()
    return this
  }
  
  waitForPageLoad() {
    cy.waitForPageLoad()
    return this
  }
  
  // Generate random user data
  generateUserData() {
    const timestamp = Date.now()
    return {
      title: Math.random() > 0.5 ? 'Mr' : 'Mrs',
      firstName: `John${timestamp}`,
      lastName: `Doe${timestamp}`,
      email: `testuser${timestamp}@example.com`,
      password: 'Test123!@#',
      birthDate: '01/01/1990',
      receiveOffers: true,
      newsletter: false
    }
  }
}

export default RegistrationPage
