class HomePage {
  constructor() {
    // CSS Selectors - Updated for actual PrestaShop demo site
    this.selectors = {
      signInLink: 'a[title="Log in to your customer account"]',
      userAccount: '.user-info a',
      userDropdown: '.user-info .dropdown-toggle',
      logo: '.logo img',
      searchBox: 'input[name="s"]',
      searchButton: 'button[type="submit"]',
      cartIcon: '.blockcart',
      cartCounter: '.cart-products-count',
      categoryMenu: '.category',
      productGrid: '.products',
      productItem: '.js-product',
      cookieConsent: '.btn-primary',
      languageSelector: '.language-selector-wrapper',
      currencySelector: '.currency-selector',
      // Fallback selectors for compatibility
      signInLinkAlt: '.user-info a',
      logoAlt: 'img[alt*="logo"]',
      searchBoxAlt: '.search-widget input',
      productItemAlt: 'article.product-miniature'
    }
    
    // XPath Selectors - Updated for actual PrestaShop demo site
    this.xpaths = {
      signInLink: "//a[@title='Log in to your customer account']",
      signInLinkAlt: "//a[contains(@class, 'user-info') or contains(text(), 'Sign')]",
      registerLink: "//a[contains(text(), 'No account')]",
      searchBox: "//input[@name='s']",
      searchBoxAlt: "//input[@placeholder or @type='search']",
      searchButton: "//button[@type='submit']",
      cartIcon: "//a[contains(@class, 'blockcart')]",
      logo: "//img[contains(@alt, 'logo') or contains(@class, 'logo')]",
      cookieAccept: "//button[contains(text(), 'Accept') or contains(text(), 'OK')]",
      productName: "//h3[contains(@class, 'product-title')] | //h2[contains(@class, 'product-title')]",
      productPrice: "//span[contains(@class, 'price')]",
      addToCart: "//button[contains(text(), 'Add to cart') or contains(@class, 'add-to-cart')]",
      productItem: "//article[contains(@class, 'product-miniature')] | //div[contains(@class, 'js-product')]"
    }
  }
  
  // Navigation methods
  visit() {
    cy.visit('/')
    return this
  }
  
  clickSignIn() {
    cy.logStep('Clicking Sign In link')
    // Try primary selector first, then fallback
    cy.get('body').then($body => {
      if ($body.find(this.selectors.signInLink).length > 0) {
        cy.get(this.selectors.signInLink).first().click()
      } else if ($body.find(this.selectors.signInLinkAlt).length > 0) {
        cy.get(this.selectors.signInLinkAlt).first().click()
      } else {
        // Fallback to any sign-in related link
        cy.get('a').contains(/sign|login/i).first().click()
      }
    })
    return this
  }
  
  clickSignInXPath() {
    cy.logStep('Clicking Sign In link using XPath')
    // Try primary XPath first, then fallback
    cy.get('body').then($body => {
      cy.xpath(this.xpaths.signInLink).then($els => {
        if ($els.length > 0) {
          cy.xpath(this.xpaths.signInLink).first().click()
        } else {
          cy.xpath(this.xpaths.signInLinkAlt).first().click()
        }
      }).catch(() => {
        // Ultimate fallback
        cy.get('a').contains(/sign|login/i).first().click()
      })
    })
    return this
  }
  
  // Search functionality
  searchProduct(productName) {
    cy.logStep(`Searching for product: ${productName}`)
    cy.get(this.selectors.searchBox).should('be.visible').clear().type(productName)
    cy.get(this.selectors.searchButton).click()
    return this
  }
  
  searchProductXPath(productName) {
    cy.logStep(`Searching for product using XPath: ${productName}`)
    cy.xpath(this.xpaths.searchBox).should('be.visible').clear().type(productName)
    cy.xpath(this.xpaths.searchButton).click()
    return this
  }
  
  // Product selection
  selectFirstProduct() {
    cy.logStep('Selecting first product from grid')
    cy.get(this.selectors.productItem).first().click()
    return this
  }
  
  selectProductByName(productName) {
    cy.logStep(`Selecting product by name: ${productName}`)
    cy.xpath(`//h2[@class='product-title']/a[contains(text(), '${productName}')]`)
      .first().click()
    return this
  }
  
  // Cart functionality
  clickCart() {
    cy.logStep('Clicking cart icon')
    cy.get(this.selectors.cartIcon).should('be.visible').click()
    return this
  }
  
  clickCartXPath() {
    cy.logStep('Clicking cart icon using XPath')
    cy.xpath(this.xpaths.cartIcon).should('be.visible').click()
    return this
  }
  
  // Verification methods
  verifyHomePage() {
    cy.logStep('Verifying home page elements')
    cy.get(this.selectors.logo).should('be.visible')
    cy.get(this.selectors.searchBox).should('be.visible')
    cy.get(this.selectors.signInLink).should('be.visible')
    return this
  }
  
  verifyCartCounter(count) {
    cy.logStep(`Verifying cart counter shows: ${count}`)
    cy.get(this.selectors.cartCounter).should('contain.text', count.toString())
    return this
  }
  
  verifySearchResults() {
    cy.logStep('Verifying search results are displayed')
    cy.get(this.selectors.productGrid).should('be.visible')
    cy.get(this.selectors.productItem).should('have.length.greaterThan', 0)
    return this
  }
  
  // Utility methods
  acceptCookies() {
    cy.logStep('Accepting cookie consent')
    cy.get('body').then($body => {
      if ($body.find(this.selectors.cookieConsent).length > 0) {
        cy.get(this.selectors.cookieConsent).click()
      }
    })
    return this
  }
  
  acceptCookiesXPath() {
    cy.logStep('Accepting cookie consent using XPath')
    cy.get('body').then($body => {
      if ($body.find(this.xpaths.cookieAccept).length > 0) {
        cy.xpath(this.xpaths.cookieAccept).click()
      }
    })
    return this
  }
  
  waitForPageLoad() {
    cy.waitForPageLoad()
    return this
  }
}

export default HomePage
