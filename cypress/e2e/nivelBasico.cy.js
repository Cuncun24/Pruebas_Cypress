describe('nivel básico', () => {
    // Visitar la página principal.
    it('visitar la pagina de vistar', () => {
        cy.visit('https://example.cypress.io');
    });

    it('Verificar que contiene el texto: “Kitchen Sink”.', () => {
        cy.visit('https://example.cypress.io');
        cy.contains('Kitchen Sink').should('be.visible');
    });

    it('Verificar que el botón “Type” existe.', () => {
        cy.visit('https://example.cypress.io');
        cy.contains('button', 'Type').should('not.exist');
    });
});