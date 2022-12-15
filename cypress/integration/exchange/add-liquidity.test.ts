describe('Add Liquidity', () => {
  it('loads the two correct tokens', () => {
    cy.visit('/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'PRX')
    cy.get('#add-liquidity-input-tokenb #pair').should('contain.text', 'PUSD')
  })

  it('loads the PRM and tokens', () => {
    cy.visit('/add/PRM/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'PRM')
    cy.get('#add-liquidity-input-tokenb #pair').should('contain.text', 'PRX')
  })

  it('loads the WPRM and tokens', () => {
    cy.visit('/add/0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'WPRM')
    cy.get('#add-liquidity-input-tokenb #pair').should('contain.text', 'PRX')
  })

  it('does not crash if PRM is duplicated', () => {
    cy.visit('/add/PRM/PRM')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'PRM')
    cy.get('#add-liquidity-input-tokenb #pair').should('not.contain.text', 'PRM')
  })

  it('does not crash if address is duplicated', () => {
    cy.visit('/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'PRX')
    cy.get('#add-liquidity-input-tokenb #pair').should('not.contain.text', 'PRX')
  })

  it('token not in storage is loaded', () => {
    cy.visit('/add/0xD74b782E05AA25c50e7330Af541d46E18f36661C/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'QUACK')
    cy.get('#add-liquidity-input-tokenb #pair').should('contain.text', 'PRX')
  })

  it('single token can be selected', () => {
    cy.visit('/add/0xD74b782E05AA25c50e7330Af541d46E18f36661C')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'QUACK')
    cy.visit('/add/0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'PUSD')
    cy.visit('/add/PRM')
    cy.get('#add-liquidity-input-tokena #pair').should('contain.text', 'PRM')
  })

  it('redirects /add/token-token to add/token/token', () => {
    cy.visit('/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed-0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288')
    cy.url().should(
      'contain',
      '/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xb30ebc0Ec978472B4a500a717880fE4D8f8c3288',
    )
  })

  it('redirects /add/PRM-token to /add/PRM/token', () => {
    cy.visit('/add/PRM-0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.url().should('contain', '/add/PRM/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
  })

  it('redirects /add/token-PRM to /add/token/PRM', () => {
    cy.visit('/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed-PRM')
    cy.url().should('contain', '/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/PRM')
  })

  it('redirects /add/WPRM to /add/WPRM/token', () => {
    cy.visit('/add/0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c-0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed')
    cy.url().should(
      'contain',
      '/add/0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed',
    )
  })

  it('redirects /add/token-WPRM to /add/token/WPRM', () => {
    cy.visit('/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed-0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c')
    cy.url().should(
      'contain',
      '/add/0xc11C087Ab5Da5C10cCb1ACcd48E5383174765bed/0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
    )
  })
})
