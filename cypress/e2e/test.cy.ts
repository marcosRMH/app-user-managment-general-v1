describe('My First Test', () => {
  it('Visits the app root url', () => {
    cy.visit('/')
    cy.contains('Control de Usuarios')
    cy.contains('Iniciar sesión')
  })
})
