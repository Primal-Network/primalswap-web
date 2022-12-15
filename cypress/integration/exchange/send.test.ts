describe('Send', () => {
  it('should redirect', () => {
    cy.visit('/send')
    cy.url().should('include', '/swap')
  })

  it('should redirect with url params', () => {
    cy.visit(
      '/send?inputCurrency=0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288&outputCurrency=0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed',
    )
    cy.url().should(
      'contain',
      '/swap?inputCurrency=0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288&outputCurrency=0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed',
    )
  })
})
