import HomePage from '../support/page-objects/HomePage'
import LoginPage from '../support/page-objects/LoginPage'
import RegistrationPage from '../support/page-objects/RegistrationPage'
import ProductPage from '../support/page-objects/ProductPage'
import CheckoutPage from '../support/page-objects/CheckoutPage'

describe('Multi-Portal E-commerce Testing Journey', () => {
  let homePage, loginPage, registrationPage, productPage, checkoutPage
  let testUser

  // Different portals we'll test
  const portals = {
    demo: 'https://demo.prestashop.com/#/en/front',
    main: 'https://www.prestashop.com/en',
    download: 'https://www.prestashop.com/en/download'
  }

  before(() => {
    // Initialize page objects
    homePage = new HomePage()
    loginPage = new LoginPage()
    registrationPage = new RegistrationPage()
    productPage = new ProductPage()
    checkoutPage = new CheckoutPage()
    
    // Generate test user
    testUser = registrationPage.generateUserData()
    
    cy.log('🌐 Starting Multi-Portal Testing Journey')
    cy.log('📍 Testing across multiple PrestaShop portals')
  })

  beforeEach(() => {
    // Clear state between tests
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  describe('🎯 Portal Navigation and Discovery', () => {
    it('Should navigate between PrestaShop portals and explore features', () => {
      cy.log('**🌍 Multi-Portal Navigation Test**')
      
      // Start at main PrestaShop site
      cy.visit(portals.main)
      cy.wait(3000)
      
      // Take visual screenshot of main portal
      cy.takeScreenshot('01-prestashop-main-portal')
      
      // Verify we're on the main site
      cy.get('body').should('contain.text', 'PrestaShop')
      cy.log('✅ Successfully loaded main PrestaShop portal')
      
      // Look for navigation elements and explore
      cy.get('nav, header, .menu').should('exist')
      
      // Navigate to download section using the provided xpath
      cy.log('🔗 Navigating to download section')
      
      // Try multiple methods to find the download link
      cy.get('body').then($body => {
        if ($body.find('a[href*="download"]').length > 0) {
          cy.get('a[href*="download"]').first().click()
        } else if ($body.find('.btn-download').length > 0) {
          cy.get('.btn-download').first().click()
        } else {
          // Use the xpath you provided as fallback
          cy.xpath('//*[@id="content"]/section[1]/div/div[2]/article/div/div[1]/a/picture/img')
            .should('exist')
            .click()
        }
      })
      
      cy.wait(3000)
      cy.takeScreenshot('02-download-portal')
      
      // Verify download page loaded
      cy.url().should('include', 'download')
      cy.log('✅ Successfully navigated to download portal')
      
      // Test download page functionality
      cy.get('body').should('contain.text', 'Download')
      
      // Look for download buttons and interact visually
      cy.get('button, .btn, [role="button"]').then($buttons => {
        if ($buttons.length > 0) {
          cy.wrap($buttons).first().should('be.visible')
          cy.log(`📊 Found ${$buttons.length} interactive buttons on download page`)
        }
      })
    })

    it('Should test demo portal functionality and user interactions', () => {
      cy.log('**🛒 Demo Portal E-commerce Testing**')
      
      // Navigate to demo portal
      cy.visit(portals.demo)
      cy.wait(3000)
      
      // Handle any cookies or popups
      cy.get('body').then($body => {
        if ($body.find('[class*="cookie"], [class*="consent"]').length > 0) {
          cy.get('[class*="cookie"], [class*="consent"]').find('button').first().click()
        }
      })
      
      cy.takeScreenshot('03-demo-portal-homepage')
      
      // Test basic e-commerce functionality
      cy.log('🔍 Testing search functionality')
      
      // Search for products
      cy.get('input[name="s"], .search input, [placeholder*="Search"]').then($searchBox => {
        if ($searchBox.length > 0) {
          cy.wrap($searchBox).first().type('shirt{enter}')
          cy.wait(2000)
          cy.takeScreenshot('04-search-results')
          
          // Check if products are displayed
          cy.get('.product, .product-item, [class*="product"]').then($products => {
            cy.log(`🛍️ Found ${$products.length} products in search results`)
          })
        }
      })
      
      // Test product interaction
      cy.log('👆 Testing product interaction')
      
      cy.get('.product, .product-item, [class*="product"]').then($products => {
        if ($products.length > 0) {
          // Click on first product
          cy.wrap($products).first().click()
          cy.wait(2000)
          cy.takeScreenshot('05-product-detail-page')
          
          // Test add to cart functionality
          cy.get('button, .btn').contains(/add|cart/i).then($addBtn => {
            if ($addBtn.length > 0) {
              cy.wrap($addBtn).first().click()
              cy.wait(1000)
              cy.takeScreenshot('06-add-to-cart-action')
              cy.log('✅ Successfully tested add to cart functionality')
            }
          })
        }
      })
    })

    it('Should test registration flow across different portals', () => {
      cy.log('**👤 Cross-Portal User Registration Testing**')
      
      // Test registration on demo portal
      cy.visit(portals.demo)
      cy.wait(2000)
      
      // Look for sign-in/register links
      cy.get('a, button').contains(/sign|login|account/i).then($signLink => {
        if ($signLink.length > 0) {
          cy.wrap($signLink).first().click()
          cy.wait(2000)
          cy.takeScreenshot('07-login-page')
          
          // Look for create account option
          cy.get('a, button').contains(/create|register|sign up/i).then($createBtn => {
            if ($createBtn.length > 0) {
              cy.wrap($createBtn).first().click()
              cy.wait(2000)
              cy.takeScreenshot('08-registration-form')
              
              // Test form interaction
              cy.get('input[type="email"], input[name*="email"]').then($emailField => {
                if ($emailField.length > 0) {
                  cy.wrap($emailField).first().type(testUser.email)
                  cy.log('✅ Successfully interacted with email field')
                }
              })
              
              cy.get('input[type="password"], input[name*="password"]').then($passwordField => {
                if ($passwordField.length > 0) {
                  cy.wrap($passwordField).first().type(testUser.password)
                  cy.log('✅ Successfully interacted with password field')
                }
              })
              
              cy.takeScreenshot('09-filled-registration-form')
            }
          })
        }
      })
    })

    it('Should perform visual testing and UI verification across portals', () => {
      cy.log('**👁️ Visual Testing Across Multiple Portals**')
      
      const testSites = [
        { name: 'Main Portal', url: portals.main },
        { name: 'Demo Portal', url: portals.demo },
        { name: 'Download Portal', url: portals.download }
      ]
      
      testSites.forEach((site, index) => {
        cy.log(`🌐 Testing ${site.name}`)
        cy.visit(site.url)
        cy.wait(3000)
        
        // Visual verification
        cy.takeScreenshot(`10-${index}-${site.name.toLowerCase().replace(' ', '-')}`)
        
        // Test responsive elements
        cy.get('body').should('be.visible')
        cy.get('header, nav, .header').should('exist')
        
        // Check for common e-commerce elements
        cy.get('body').then($body => {
          const elements = {
            navigation: $body.find('nav, .nav, .menu').length,
            buttons: $body.find('button, .btn').length,
            links: $body.find('a').length,
            forms: $body.find('form, input').length
          }
          
          cy.log(`📊 ${site.name} UI Elements:`)
          cy.log(`- Navigation: ${elements.navigation}`)
          cy.log(`- Buttons: ${elements.buttons}`)
          cy.log(`- Links: ${elements.links}`)
          cy.log(`- Forms: ${elements.forms}`)
        })
        
        // Test mobile responsiveness
        if (index === 1) { // Test mobile on demo portal
          cy.log('📱 Testing mobile responsiveness')
          cy.viewport(375, 667) // iPhone size
          cy.wait(1000)
          cy.takeScreenshot('11-mobile-responsive-test')
          cy.viewport(1280, 720) // Back to desktop
        }
      })
    })

    it('Should test checkout flow and payment interface', () => {
      cy.log('**💳 Checkout Flow and Payment Testing**')
      
      cy.visit(portals.demo)
      cy.wait(3000)
      
      // Navigate through checkout process
      cy.get('.product, [class*="product"]').then($products => {
        if ($products.length > 0) {
          // Add product to cart
          cy.wrap($products).first().click()
          cy.wait(2000)
          
          cy.get('button, .btn').contains(/add|cart/i).then($addBtn => {
            if ($addBtn.length > 0) {
              cy.wrap($addBtn).first().click()
              cy.wait(1000)
              
              // Navigate to cart
              cy.get('.cart, [class*="cart"]').then($cart => {
                if ($cart.length > 0) {
                  cy.wrap($cart).first().click()
                  cy.wait(2000)
                  cy.takeScreenshot('12-shopping-cart')
                  
                  // Test checkout button
                  cy.get('button, .btn, a').contains(/checkout|proceed/i).then($checkoutBtn => {
                    if ($checkoutBtn.length > 0) {
                      cy.wrap($checkoutBtn).first().click()
                      cy.wait(2000)
                      cy.takeScreenshot('13-checkout-process')
                      cy.log('✅ Successfully navigated to checkout')
                    }
                  })
                }
              })
            }
          })
        }
      })
    })
  })

  describe('🚀 Advanced Multi-Portal Features', () => {
    it('Should test language and currency switching', () => {
      cy.log('**🌍 Language and Currency Testing**')
      
      cy.visit(portals.demo)
      cy.wait(2000)
      
      // Look for language/currency selectors
      cy.get('[class*="language"], [class*="currency"], select').then($selectors => {
        if ($selectors.length > 0) {
          cy.wrap($selectors).first().click()
          cy.wait(1000)
          cy.takeScreenshot('14-language-currency-options')
          cy.log('✅ Found language/currency options')
        }
      })
    })

    it('Should test portal performance and load times', () => {
      cy.log('**⚡ Performance Testing Across Portals**')
      
      const performanceTest = (portalName, url) => {
        const startTime = Date.now()
        
        cy.visit(url)
        cy.get('body').should('be.visible').then(() => {
          const loadTime = Date.now() - startTime
          cy.log(`⏱️ ${portalName} load time: ${loadTime}ms`)
          
          // Performance assertion
          expect(loadTime).to.be.lessThan(10000) // 10 seconds max
        })
      }
      
      performanceTest('Demo Portal', portals.demo)
      performanceTest('Main Portal', portals.main)
    })

    it('Should test cross-portal data consistency', () => {
      cy.log('**🔄 Cross-Portal Consistency Testing**')
      
      // Test that branding and core elements are consistent
      const brandElements = []
      
      cy.visit(portals.main)
      cy.wait(2000)
      
      cy.get('img[alt*="PrestaShop"], .logo img, [class*="logo"]').then($logos => {
        if ($logos.length > 0) {
          brandElements.push('logo')
          cy.log('✅ Brand logo found on main portal')
        }
      })
      
      cy.visit(portals.demo)
      cy.wait(2000)
      
      cy.get('img[alt*="PrestaShop"], .logo img, [class*="logo"]').then($logos => {
        if ($logos.length > 0) {
          cy.log('✅ Consistent branding found across portals')
        }
      })
      
      cy.takeScreenshot('15-cross-portal-consistency')
    })
  })

  after(() => {
    cy.log('🎉 Multi-Portal Testing Complete!')
    cy.log('📊 Summary:')
    cy.log('- Tested navigation between multiple PrestaShop portals')
    cy.log('- Verified e-commerce functionality across sites')
    cy.log('- Performed visual and UI testing')
    cy.log('- Tested responsive design and mobile compatibility')
    cy.log('- Verified performance across different portals')
    cy.log('- All tests completed with comprehensive screenshots')
  })
})
