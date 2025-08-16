class HomePage {
  constructor() {
    // Updated CSS Selectors for current PrestaShop demo
    this.selectors = {
      signInLink: '.user-info a, .header-nav a[title*="Log in"], a[href*="login"]',
      userAccount: '.account, .user-info',
      logo: '.logo img, #_desktop_logo img',
      searchBox: 'input[name="s"], .search-widget input, input[type="search"]',
      searchButton: 'button[type="submit"], .search-widget button',
      cartIcon: '.blockcart, .shopping-cart, .cart-preview',
      cartCounter: '.cart-products-count, .cart-products-count-js',
      productGrid: '.products, .product-list',
      productItem: '.js-product, .product-miniature, article.product-miniature',
      cookieConsent: '.btn-primary, button[id*="cookie"], .cookie-consent button',
      categoryMenu: '.category, .main-menu',
      // Fallback selectors
      signInLinkAlt: 'a[title*="Log in"], a[href*="my-account"]',
      logoAlt: 'img[alt*="logo"], .logo img',
      searchBoxAlt: '.search-widget input, input[placeholder*="Search"]',
      productItemAlt: 'article.product-miniature, .product-item'
    }
    
    // Updated XPath Selectors
    this.xpaths = {
      signInLink: "//a[contains(@title, 'Log in') or contains(@href, 'login') or contains(text(), 'Sign in')]",
      searchBox: "//input[@name='s' or @type='search' or contains(@placeholder, 'Search')]",
      searchButton: "//button[@type='submit' or contains(@class, 'search')]",
      cartIcon: "//a[contains(@class, 'blockcart') or contains(@class, 'cart')]",
      logo: "//img[contains(@alt, 'logo') or contains(@class, 'logo')]",
      cookieAccept: "//button[contains(text(), 'Accept') or contains(text(), 'OK') or contains(@id, 'cookie')]",
      productItem: "//article[contains(@class, 'product-miniature')] | //div[contains(@class, 'js-product')]"
    }
  }
  
  visit() {
    cy.visit('/');
    this.waitForPageLoad();
    this.handleCookieConsent();
    return this;
  }
  
  waitForPageLoad() {
    cy.get('body').should('be.visible');
    cy.wait(3000); // Allow for dynamic content
    return this;
  }
  
  handleCookieConsent() {
    cy.get('body').then($body => {
      if ($body.find('[id*="cookie"], .cookie-consent, .gdpr').length > 0) {
        cy.get('[id*="cookie"] button, .cookie-consent button, .gdpr button')
          .contains(/accept|ok|agree/i)
          .click({ force: true });
      }
    });
    return this;
  }
  
  clickSignIn() {
    cy.logStep('Clicking Sign In link');
    cy.get('body').then($body => {
      const selectors = [
        '.user-info a',
        'a[title*="Log in"]',
        'a[href*="login"]',
        'a[href*="my-account"]'
      ];
      
      let found = false;
      for (const selector of selectors) {
        if ($body.find(selector).length > 0) {
          cy.get(selector).first().click({ force: true });
          found = true;
          break;
        }
      }
      
      if (!found) {
        cy.get('a').contains(/sign|login/i).first().click({ force: true });
      }
    });
    cy.wait(2000);
    return this;
  }
  
  clickSignInXPath() {
    cy.logStep('Clicking Sign In link using XPath');
    cy.xpath(this.xpaths.signInLink).first().click({ force: true });
    cy.wait(2000);
    return this;
  }
  
  searchProduct(productName) {
    cy.logStep(`Searching for product: ${productName}`);
    cy.get(this.selectors.searchBox).should('be.visible').clear().type(productName);
    cy.get(this.selectors.searchButton).click();
    cy.wait(3000);
    return this;
  }
  
  selectFirstProduct() {
    cy.logStep('Selecting first product from grid');
    cy.get(this.selectors.productItem).first().should('be.visible').click();
    return this;
  }
  
  verifyHomePage() {
    cy.get(this.selectors.logo).should('be.visible');
    cy.url().should('contain', 'prestashop.com');
    return this;
  }
  
  verifySearchResults() {
    cy.get(this.selectors.productGrid).should('be.visible');
    cy.get(this.selectors.productItem).should('have.length.greaterThan', 0);
    return this;
  }
}

export default HomePage;
