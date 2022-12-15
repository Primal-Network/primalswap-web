describe('Remove Liquidity', () => {
  it('redirects from address-address to address/address', () => {
    cy.visit('/remove/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed-0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288')
    cy.url().should(
      'contain',
      '/remove/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288',
    )
  })

  it('prm-prx remove', () => {
    cy.visit('/remove/PRM/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#remove-liquidity-tokena-symbol').should('contain.text', 'PRM')
    cy.get('#remove-liquidity-tokenb-symbol').should('contain.text', 'PRX')
  })

  it('prx-prm remove', () => {
    cy.visit('/remove/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/PRM')
    cy.get('#remove-liquidity-tokena-symbol').should('contain.text', 'PRX')
    cy.get('#remove-liquidity-tokenb-symbol').should('contain.text', 'PRM')
  })

  it('loads the two correct tokens', () => {
    cy.visit('/remove/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288')
    cy.get('#remove-liquidity-tokena-symbol').should('contain.text', 'PRX')
    cy.get('#remove-liquidity-tokenb-symbol').should('contain.text', 'PUSD')
  })

  it('does not crash if PRM is duplicated', () => {
    cy.visit('/remove/PRM/PRM')
    cy.get('#remove-liquidity-tokena-symbol').should('contain.text', 'PRM')
    cy.get('#remove-liquidity-tokenb-symbol').should('contain.text', 'PRM')
  })

  it('does not crash if token is duplicated', () => {
    cy.visit('/remove/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#remove-liquidity-tokena-symbol').should('contain.text', 'PRX')
    cy.get('#remove-liquidity-tokenb-symbol').should('contain.text', 'PRX')
  })

  it('token not in storage is loaded', () => {
    cy.visit('/remove/0xD74b782E05AA25c50e7330Af541d46E18f36661C/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#remove-liquidity-tokena-symbol').should('contain.text', 'QUACK')
    cy.get('#remove-liquidity-tokenb-symbol').should('contain.text', 'PRX')
  })
})
