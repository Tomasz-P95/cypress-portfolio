import NetworkPage from '../pages/NetworkPage'
import commentData from '../fixtures/interceptComment.json'

describe('Network Interception & Mocking - cy.intercept()', () => {
  beforeEach(() => {
    NetworkPage.visit()
  })

  it('NET-01 [Spying]: Should intercept the real GET request and wait for the 200 status', () => {
    // 1. Registering the hearing of GET request before action on UI
    cy.intercept('GET', '**/comments/*').as('getComment')

    // 2. Clicking on the button
    NetworkPage.clickGetComment()

    // 3. Waiting for ending of network's request and checking the HTTP status
    cy.wait('@getComment').its('response.statusCode').should('eq', 200)
    NetworkPage.verifyCommentContains('laudantium enim quasi est quidem')
  })

  it('NET-02 [Stubbing]: Should replace response from the server to our mock from fixtures', () => {
    const { stubbedComment } = commentData

    // Intercept the real GET and return our own JSON object instead of making real request to backend
    cy.intercept('GET', '**/comments/*', {
      statusCode: 200,
      body: stubbedComment,
    }).as('stubbedGetComment')

    NetworkPage.clickGetComment()

    cy.wait('@stubbedGetComment')
    NetworkPage.verifyCommentContains(stubbedComment.body)
  })

  it('NET-03 [Error Handling]: Should handle the 404 error from the server and display a message on UI', () => {
    const { errorMessage } = commentData

    // Simulate 404 error from backend
    cy.intercept('PUT', '**/comments/*', {
      statusCode: 404,
      body: { error: errorMessage },
      delayMs: 200,
    }).as('failedPutComment')

    NetworkPage.clickUpdateComment()

    cy.wait('@failedPutComment').its('response.statusCode').should('eq', 404)
    NetworkPage.verifyPutErrorContains(errorMessage)
  })
})
