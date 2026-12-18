[![Cypress E2E & API Tests](https://github.com/Tomasz-P95/cypress-portfolio/actions/workflows/cypress.yml/badge.svg)](https://github.com/Tomasz-P95/cypress-portfolio/actions/workflows/cypress.yml)
# Cypress E2E, API & Network Interception Portfolio

Automated test suite built with **Cypress** and **JavaScript**, demonstrating scalable test architecture across UI flows, REST APIs, and network-level edge cases.

## Tech Stack & Architecture

- **Framework:** Cypress (JavaScript)
- **UI Architecture:** Page Object Model (`pages/`) with encapsulated getters and verification methods
- **API Architecture:** Service / API Client Pattern (`services/`) for clean REST endpoint abstraction
- **Reusability & Data:** Custom Cypress Commands (`cy.login()`) & externalized test data in `fixtures/`
- **Network Testing:** Request spying, response stubbing, and HTTP 404 error simulation via `cy.intercept()`
- **CI/CD:** Automated test execution via **GitHub Actions** on every push and pull request

## Project Structure

```text
.github/
└── workflows/
    └── cypress.yml           # GitHub Actions CI pipeline
cypress/
├── e2e/
│   ├── login.cy.js           # Authentication scenarios (positive & negative)
│   ├── shopping.cy.js        # End-to-end cart & checkout user flow
│   ├── api.cy.js             # REST API CRUD & schema validation
│   └── network.cy.js         # Network spying, mocking & error handling
├── fixtures/
│   ├── users.json            # User credentials
│   ├── checkout.json         # Customer & product test data
│   ├── posts.json            # REST API request payloads
│   └── interceptComment.json # Mocked network responses
├── pages/
│   ├── LoginPage.js          # Login view Page Object
│   ├── InventoryPage.js      # Product catalog Page Object
│   ├── CartPage.js           # Cart & checkout Page Object
│   └── NetworkPage.js        # Network demo Page Object
├── services/
│   └── PostsApi.js           # REST API Service Client
└── support/
    └── commands.js           # Custom reusable commands
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run all tests headlessly:
   ```bash
   npx cypress run
   ```
4. Or open the interactive Cypress Test Runner:
   ```bash
   npx cypress open
   ```
