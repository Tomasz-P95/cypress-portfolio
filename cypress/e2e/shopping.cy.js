import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'
import CartPage from '../pages/CartPage'
import usersData from '../fixtures/users.json'
import checkoutData from '../fixtures/checkout.json'

describe('Purchase Module E2E - SauceDemo', () => {
  beforeEach(() => {
    const { username, password } = usersData.validUser
    cy.login(username, password)
  })

  it(`TC-05: Add a product to the basket and check the product's count`, () => {
    InventoryPage.addBackPackToCart()
    InventoryPage.verifyCountBadge('1')
  })

  it(`TC-06: Remove a product from the basket on product's list`, () => {
    InventoryPage.addBackPackToCart()
    InventoryPage.verifyCountBadge('1')

    InventoryPage.removeBackPackFromCart()
    InventoryPage.verifyCartIsEmpty()
  })

  it('TC-07: Go through the buying process (End-to-End)', () => {
    const { firstName, lastName, postalCode } = checkoutData.customer

    InventoryPage.addBackPackToCart()
    InventoryPage.goToCart()

    CartPage.verifyProductInCart(checkoutData.products.backpack)
    CartPage.proceedToCheckout()
    CartPage.fillCheckoutInfo(firstName, lastName, postalCode)
    CartPage.finishOrder()

    CartPage.verifyOrderCompleted()
  })
})
