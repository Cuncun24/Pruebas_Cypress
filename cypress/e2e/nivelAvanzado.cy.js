describe('Nivel Avanzado', () => {
    // Ir al módulo de Form.
    it('Ir al módulo de “Form”.', () => {
        cy.visit('https://example.cypress.io');
        cy.get('.home-list').contains('Actions').click()
    });

    // Llenar los campos (nombre, correo, comentario).
    it('Llenar los campos (nombre, correo, comentario).', () => {
        cy.visit('https://example.cypress.io');
        cy.get('.home-list').contains('Actions').click()
        cy.get('#fullName1').type('Juan');
        cy.get('#email1').type('[EMAIL_ADDRESS]');
        cy.get('#description').type('Hola');
    });

    // Enviar formulario.
    it('Enviar el formulario.', () => {
        cy.visit('https://example.cypress.io');
        cy.get('.home-list').contains('Actions').click()
        cy.get('#fullName1').type('Juan');
        cy.get('#email1').type('[EMAIL_ADDRESS]');
        cy.get('#description').type('Hola');
        cy.get(".action-form").submit()
    });

    // Validar un mensaje de éxito.
    it('Validar un mensaje de éxito.', () => {
        cy.visit('https://example.cypress.io');
        cy.get('.home-list').contains('Actions').click()
        cy.get('#fullName1').type('Juan');
        cy.get('#email1').type('[EMAIL_ADDRESS]');
        cy.get('#description').type('Hola');
        cy.get(".action-form").submit()
        cy.contains('Your form has been submitted!').should('be.visible');
    });

    it("inicio sesion", () => {
        cy.visit('https://example.cypress.io/commands/actions')
        cy.get('#email1').type('admin@test.com')
        cy.get('#password1').type('password123')
        cy.get('.action-form').submit()
        cy.contains('Your form has been submitted!').should('be.visible')

        cy.contains('Querying').click({ force: true })
        cy.url().should('include', '/commands/querying')

        cy.get('.navbar-brand').click()

        cy.url().should('eq', 'https://example.cypress.io/')
        cy.contains('Kitchen Sink').should('be.visible')
    })
});