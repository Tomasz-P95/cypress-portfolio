class LoginPage {
  // Methods which return elements
  getUsernameInput() {
    return cy.get('[data-test="username"]')
  }

  getPasswordInput() {
    return cy.get('[data-test="password"]')
  }

  getLoginButton() {
    return cy.get('[data-test="login-button"]')
  }

  getErrorMessage() {
    return cy.get('[data-test="error"]')
  }

  getInventoryTitle() {
    return cy.get('[data-test="title"]')
  }

  // Action user can make on the login page
  visit() {
    cy.visit('https://www.saucedemo.com/')
  }

  login(username, password) {
    if (username) {
      this.getUsernameInput().clear().type(username)
    }
    if (password) {
      this.getPasswordInput().clear().type(password)
    }
    this.getLoginButton().click()
  }

  verifyErrorMessage(expectedText) {
    this.getErrorMessage().should('be.visible').and('contain.text', expectedText)
  }

  verifySuccessfulLogin() {
    cy.url().should('include', 'inventory.html')
    this.getInventoryTitle().should('have.text', 'Products')
  }
}

export default new LoginPage()
