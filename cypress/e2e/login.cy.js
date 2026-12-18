import LoginPage from '../pages/LoginPage'
import usersData from '../fixtures/users.json'

describe('Login tests on  SauceDemo', () => {
  const { validUser, invalidUser, lockedUser } = usersData

  beforeEach(() => {
    // Before every test, we're loading the main page
    LoginPage.visit()
  })

  it('TC-01: Should login with correct data (positive scenario)', () => {
    LoginPage.login(validUser.username, validUser.password)
    LoginPage.verifySuccessfulLogin()

    // Assertion - check URL if the page changed to page with products
    cy.url().should('include', '/inventory.html')
    LoginPage.getInventoryTitle().should('have.text', 'Products')
  })

  it('TC-02: Should display error when incorrect data is provided (negative scenario)', () => {
    LoginPage.login(invalidUser.username, invalidUser.password)
    LoginPage.getErrorMessage()
      .should('be.visible')
      .and('contain.text', 'Username and password do not match')
  })

  it('TC-03 : Should lock the access for banned account', () => {
    LoginPage.login(lockedUser.username, lockedUser.password)
    LoginPage.verifyErrorMessage('Sorry, this user has been locked out.')
  })

  it('TC-04: Should show the message that login is required on the empty form', () => {
    LoginPage.login('', '')
    LoginPage.verifyErrorMessage('Username is required')
  })
})
