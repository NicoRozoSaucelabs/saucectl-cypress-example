context('Actions', () => {
//   beforeEach(() => {
//     cy.visit('https://example.cypress.io/commands/actions')
//   })
  it('renders correctly on a mobile screen (375x667)', () => {
  // Set the viewport to width 375 and height 667
  cy.viewport(375, 667) 
  
  cy.visit('https://example.com')

})
})