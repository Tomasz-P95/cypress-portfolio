class CartPage {
  //Getters of page's elements

  getCartItemName() {
    return cy.get('[data-test="inventory-item-name"]')
  }

  getCheckoutButton() {
    return cy.get('[data-test="checkout"]')
  }

  getFirstNameInput() {
    return cy.get('[data-test="firstName"]')
  }

  getLastNameInput() {
    return cy.get('[data-test="lastName"]')
  }

  getPostalCodeInput() {
    return cy.get('[data-test="postalCode"]')
  }

  getContinueButton() {
    return cy.get('[data-test="continue"]')
  }

  getFinishButton() {
    return cy.get('[data-test="finish"]')
  }

  getCompletedHeader() {
    return cy.get('[data-test="complete-header"]')
  }

  //User's actions

  proceedToCheckout() {
    this.getCheckoutButton().click()
  }

  fillCheckoutInfo(firstName, lastName, postalCode) {
    this.getFirstNameInput().type(firstName)
    this.getLastNameInput().type(lastName)
    this.getPostalCodeInput().type(postalCode)
    this.getContinueButton().click()
  }

  finishOrder() {
    this.getFinishButton().click()
  }

  //Verifying methods

  verifyProductInCart(productName) {
    this.getCartItemName().should('be.visible').and('have.text', productName)
  }

  verifyOrderCompleted() {
    this.getCompletedHeader().should('be.visible').and('have.text', 'Thank you for your order!')
  }
}

export default new CartPage()
