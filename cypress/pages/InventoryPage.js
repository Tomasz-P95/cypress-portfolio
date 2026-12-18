class InventoryPage {
  //Getters of page's elements

  getBackPackAddButton() {
    return cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
  }

  getBackPackRemoveButton() {
    return cy.get('[data-test="remove-sauce-labs-backpack"]')
  }

  getCartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]')
  }

  getCartLink() {
    return cy.get('[data-test="shopping-cart-link"]')
  }

  //User's actions

  addBackPackToCart() {
    this.getBackPackAddButton().click()
  }

  removeBackPackFromCart() {
    this.getBackPackRemoveButton().click()
  }

  goToCart() {
    this.getCartLink().click()
  }

  //Verifying methods

  verifyCountBadge(expectedCount) {
    this.getCartBadge().should('be.visible').and('have.text', expectedCount)
  }

  verifyCartIsEmpty() {
    this.getCartBadge().should('not.exist')
  }
}

export default new InventoryPage()
