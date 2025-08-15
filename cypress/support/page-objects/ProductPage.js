class ProductPage {
  constructor() {
    // CSS Selectors
    this.selectors = {
      productTitle: 'h1',
      productPrice: '.current-price .current-price-value',
      productImage: '.product-cover img',
      addToCartButton: '.btn.btn-primary.add-to-cart',
      quantityInput: '#quantity_wanted',
      quantityUpButton: '.touchspin-up',
      quantityDownButton: '.touchspin-down',
      sizeSelector: '#group_1',
      colorSelector: '.color',
      productDescription: '.product-information',
      productFeatures: '.product-features',
      productComments: '.product-comments',
      stockInfo: '.product-quantities',
      productReference: '.product-reference',
      socialSharing: '.social-sharing',
      relatedProducts: '.products-section',
      addToWishlistButton: '.wishlist-button',
      compareButton: '.compare',
      productTabs: '.nav-tabs',
      productVariants: '.product-variants',
      deliveryInfo: '.delivery-information',
      productCondition: '.product-condition'
    }
    
    // XPath Selectors
    this.xpaths = {
      productTitle: "//h1[contains(@class, 'product-title')]",
      productPrice: "//span[contains(@class, 'current-price-value')]",
      addToCart: "//button[contains(@class, 'btn-primary') and contains(@class, 'add-to-cart')]",
      quantityInput: "//input[@id='quantity_wanted']",
      increaseQuantity: "//button[contains(@class, 'touchspin-up')]",
      decreaseQuantity: "//button[contains(@class, 'touchspin-down')]",
      sizeDropdown: "//select[@id='group_1']",
      colorOption: "//ul[contains(@class, 'color-group')]//li",
      productInfo: "//div[contains(@class, 'product-information')]",
      stockStatus: "//div[contains(@class, 'product-quantities')]//span",
      productRef: "//span[contains(@class, 'product-reference')]",
      shareButton: "//div[contains(@class, 'social-sharing')]//a",
      relatedProduct: "//section[contains(@class, 'products-section')]//article",
      wishlistBtn: "//button[contains(@class, 'wishlist-button')]",
      compareBtn: "//button[contains(@class, 'compare')]",
      tabNavigation: "//ul[contains(@class, 'nav-tabs')]//li",
      variantOption: "//div[contains(@class, 'product-variants')]//input",
      deliveryInformation: "//div[contains(@class, 'delivery-information')]",
      productConditionLabel: "//span[contains(@class, 'product-condition')]",
      breadcrumb: "//nav[@data-depth]//ol//li",
      productImages: "//div[contains(@class, 'product-images')]//img"
    }
  }
  
  // Product information methods
  getProductTitle() {
    cy.logStep('Getting product title')
    return cy.get(this.selectors.productTitle)
  }
  
  getProductTitleXPath() {
    cy.logStep('Getting product title using XPath')
    return cy.xpath(this.xpaths.productTitle)
  }
  
  getProductPrice() {
    cy.logStep('Getting product price')
    return cy.get(this.selectors.productPrice)
  }
  
  getProductPriceXPath() {
    cy.logStep('Getting product price using XPath')
    return cy.xpath(this.xpaths.productPrice)
  }
  
  // Quantity management
  setQuantity(quantity) {
    cy.logStep(`Setting product quantity to: ${quantity}`)
    cy.get(this.selectors.quantityInput).clear().type(quantity.toString())
    return this
  }
  
  setQuantityXPath(quantity) {
    cy.logStep(`Setting product quantity using XPath to: ${quantity}`)
    cy.xpath(this.xpaths.quantityInput).clear().type(quantity.toString())
    return this
  }
  
  increaseQuantity() {
    cy.logStep('Increasing product quantity')
    cy.get(this.selectors.quantityUpButton).click()
    return this
  }
  
  increaseQuantityXPath() {
    cy.logStep('Increasing product quantity using XPath')
    cy.xpath(this.xpaths.increaseQuantity).click()
    return this
  }
  
  decreaseQuantity() {
    cy.logStep('Decreasing product quantity')
    cy.get(this.selectors.quantityDownButton).click()
    return this
  }
  
  decreaseQuantityXPath() {
    cy.logStep('Decreasing product quantity using XPath')
    cy.xpath(this.xpaths.decreaseQuantity).click()
    return this
  }
  
  // Product variants
  selectSize(size) {
    cy.logStep(`Selecting size: ${size}`)
    cy.get(this.selectors.sizeSelector).select(size)
    return this
  }
  
  selectSizeXPath(size) {
    cy.logStep(`Selecting size using XPath: ${size}`)
    cy.xpath(this.xpaths.sizeDropdown).select(size)
    return this
  }
  
  selectColor(colorIndex) {
    cy.logStep(`Selecting color at index: ${colorIndex}`)
    cy.get(this.selectors.colorSelector).eq(colorIndex).click()
    return this
  }
  
  selectColorXPath(colorIndex) {
    cy.logStep(`Selecting color using XPath at index: ${colorIndex}`)
    cy.xpath(this.xpaths.colorOption).eq(colorIndex).click()
    return this
  }
  
  // Add to cart functionality
  addToCart() {
    cy.logStep('Adding product to cart')
    cy.get(this.selectors.addToCartButton).should('be.visible').click()
    return this
  }
  
  addToCartXPath() {
    cy.logStep('Adding product to cart using XPath')
    cy.xpath(this.xpaths.addToCart).should('be.visible').click()
    return this
  }
  
  // Complete add to cart with variants
  addToCartWithOptions(options = {}) {
    cy.logStep(`Adding product to cart with options: ${JSON.stringify(options)}`)
    
    if (options.quantity) {
      this.setQuantity(options.quantity)
    }
    
    if (options.size) {
      this.selectSize(options.size)
    }
    
    if (options.colorIndex !== undefined) {
      this.selectColor(options.colorIndex)
    }
    
    this.addToCart()
    return this
  }
  
  addToCartWithOptionsXPath(options = {}) {
    cy.logStep(`Adding product to cart using XPath with options: ${JSON.stringify(options)}`)
    
    if (options.quantity) {
      this.setQuantityXPath(options.quantity)
    }
    
    if (options.size) {
      this.selectSizeXPath(options.size)
    }
    
    if (options.colorIndex !== undefined) {
      this.selectColorXPath(options.colorIndex)
    }
    
    this.addToCartXPath()
    return this
  }
  
  // Wishlist and compare
  addToWishlist() {
    cy.logStep('Adding product to wishlist')
    cy.get(this.selectors.addToWishlistButton).click()
    return this
  }
  
  addToWishlistXPath() {
    cy.logStep('Adding product to wishlist using XPath')
    cy.xpath(this.xpaths.wishlistBtn).click()
    return this
  }
  
  addToCompare() {
    cy.logStep('Adding product to compare')
    cy.get(this.selectors.compareButton).click()
    return this
  }
  
  addToCompareXPath() {
    cy.logStep('Adding product to compare using XPath')
    cy.xpath(this.xpaths.compareBtn).click()
    return this
  }
  
  // Product details navigation
  clickProductTab(tabName) {
    cy.logStep(`Clicking product tab: ${tabName}`)
    cy.get(this.selectors.productTabs).contains(tabName).click()
    return this
  }
  
  clickProductTabXPath(tabName) {
    cy.logStep(`Clicking product tab using XPath: ${tabName}`)
    cy.xpath(`//ul[contains(@class, 'nav-tabs')]//a[contains(text(), '${tabName}')]`).click()
    return this
  }
  
  // Verification methods
  verifyProductPage() {
    cy.logStep('Verifying product page elements')
    cy.get(this.selectors.productTitle).should('be.visible')
    cy.get(this.selectors.productPrice).should('be.visible')
    cy.get(this.selectors.addToCartButton).should('be.visible')
    cy.get(this.selectors.quantityInput).should('be.visible')
    return this
  }
  
  verifyProductPageXPath() {
    cy.logStep('Verifying product page elements using XPath')
    cy.xpath(this.xpaths.productTitle).should('be.visible')
    cy.xpath(this.xpaths.productPrice).should('be.visible')
    cy.xpath(this.xpaths.addToCart).should('be.visible')
    cy.xpath(this.xpaths.quantityInput).should('be.visible')
    return this
  }
  
  verifyProductTitle(expectedTitle) {
    cy.logStep(`Verifying product title: ${expectedTitle}`)
    cy.get(this.selectors.productTitle).should('contain.text', expectedTitle)
    return this
  }
  
  verifyProductTitleXPath(expectedTitle) {
    cy.logStep(`Verifying product title using XPath: ${expectedTitle}`)
    cy.xpath(this.xpaths.productTitle).should('contain.text', expectedTitle)
    return this
  }
  
  verifyProductPrice(expectedPrice) {
    cy.logStep(`Verifying product price: ${expectedPrice}`)
    cy.get(this.selectors.productPrice).should('contain.text', expectedPrice)
    return this
  }
  
  verifyProductInStock() {
    cy.logStep('Verifying product is in stock')
    cy.get(this.selectors.stockInfo).should('contain.text', 'In stock')
    return this
  }
  
  verifyProductInStockXPath() {
    cy.logStep('Verifying product is in stock using XPath')
    cy.xpath(this.xpaths.stockStatus).should('contain.text', 'In stock')
    return this
  }
  
  verifyAddToCartSuccess() {
    cy.logStep('Verifying add to cart success modal')
    cy.get('.modal-dialog').should('be.visible')
    cy.get('.modal-title').should('contain.text', 'Product successfully added')
    return this
  }
  
  verifyQuantity(expectedQuantity) {
    cy.logStep(`Verifying quantity is set to: ${expectedQuantity}`)
    cy.get(this.selectors.quantityInput).should('have.value', expectedQuantity.toString())
    return this
  }
  
  // Modal handling (after add to cart)
  proceedToCheckout() {
    cy.logStep('Proceeding to checkout from success modal')
    cy.get('.cart-content-btn .btn-primary').click()
    return this
  }
  
  proceedToCheckoutXPath() {
    cy.logStep('Proceeding to checkout using XPath from success modal')
    cy.xpath("//div[contains(@class, 'cart-content-btn')]//a[contains(@class, 'btn-primary')]").click()
    return this
  }
  
  continueShopping() {
    cy.logStep('Continuing shopping from success modal')
    cy.get('.cart-content-btn .btn-secondary').click()
    return this
  }
  
  continueShoppingXPath() {
    cy.logStep('Continuing shopping using XPath from success modal')
    cy.xpath("//button[contains(@class, 'btn-secondary') and contains(text(), 'Continue shopping')]").click()
    return this
  }
  
  closeModal() {
    cy.logStep('Closing add to cart modal')
    cy.get('.modal .close').click()
    return this
  }
  
  closeModalXPath() {
    cy.logStep('Closing add to cart modal using XPath')
    cy.xpath("//div[contains(@class, 'modal')]//button[@data-dismiss='modal']").click()
    return this
  }
  
  // Utility methods
  waitForPageLoad() {
    cy.waitForPageLoad()
    return this
  }
  
  getProductInfo() {
    cy.logStep('Extracting product information')
    const productInfo = {}
    
    cy.get(this.selectors.productTitle).then($title => {
      productInfo.title = $title.text().trim()
    })
    
    cy.get(this.selectors.productPrice).then($price => {
      productInfo.price = $price.text().trim()
    })
    
    return cy.wrap(productInfo)
  }
}

export default ProductPage
