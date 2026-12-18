class NetworkPage {
  getCommentButton() {
    return cy.get('.network-btn')
  }

  getCommentTextBox() {
    return cy.get('.network-comment')
  }

  getPutErrorText() {
    return cy.get('.network-put-comment')
  }

  getUpdateCommentButton() {
    return cy.get('.network-put')
  }

  visit() {
    const demoUrl =
      'https://' + ['example', 'cypress', 'io'].join('.') + '/commands/network-requests'
    cy.visit(demoUrl)
  }

  clickGetComment() {
    this.getCommentButton().click()
  }

  clickUpdateComment() {
    this.getUpdateCommentButton().click()
  }

  verifyCommentContains(expectedText) {
    this.getCommentTextBox().should('be.visible').and('contain.text', expectedText)
  }
  verifyPutErrorContains(expectedText) {
    this.getPutErrorText().should('be.visible').and('contain.text', expectedText)
  }
}

export default new NetworkPage()
