context('Actions', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })
  it('.type() - type into a DOM element', () => {
    // https://on.cypress.io/type
    cy.get('.action-email')
        .type('fake@email.com').should('have.value', 'fake@email.com')
  })
  it('renders correctly on a custom large screen', () => {
  cy.viewport(2560, 1440) 
  cy.visit('https://example.com')
  })
  it('tests the mobile menu', () => {
  cy.viewport('iphone-xr')
  cy.visit('https://example.com')
  cy.get('.hamburger-menu').should('be.visible')
})
})
