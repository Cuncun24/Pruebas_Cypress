describe('Nivel Medio', () => {

    it('Ingresar a la opción “Type”.', () => {
        cy.visit('https://example.cypress.io');
        cy.contains('a', 'type').click();
    });


    it('Escribir su nombre en el input.', () => {
        cy.visit('https://example.cypress.io');
        cy.contains('a', 'type').click();
        cy.get('#fullName1').type('Juan');
    });

    it('Verificar que el texto ingresado sea correcto.', () => {
        cy.visit('https://example.cypress.io');
        cy.contains('a', 'type').click();
        cy.get('#fullName1').type('Juan');
        cy.get('#fullName1').should('have.value', 'Juan');
    });

    it('Ir a “Checkboxes”.', () => {
        cy.visit('https://example.cypress.io');
        cy.contains('a', 'type').click();
        cy.get('.action-checkboxes').scrollIntoView().should('be.visible');

    });

    it('Seleccionar todos los checkbox.', () => {
        cy.visit('https://example.cypress.io');
        cy.get('.home-list').contains('Actions').click()
        cy.get('.well [type="checkbox"]')
            .check({ force: true })
            .should('be.checked')
    });

    it('Verificar que quedaron marcados.', () => {
        cy.visit('https://example.cypress.io');
        cy.get('.home-list').contains('Actions').click()
        cy.get('.well [type="checkbox"]')
            .check({ force: true })
            .should('be.checked')
    });
});