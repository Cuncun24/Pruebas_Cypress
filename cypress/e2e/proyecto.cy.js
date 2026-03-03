describe('Actividad final del proyecto', () => {

  it('Flujo completo con evidencias', () => {

    // Abrir la página de inicio
    cy.visit('https://frontend-gxnova-production.up.railway.app/')
    cy.contains('Iniciar Sesión').should('be.visible')
    cy.screenshot('1-pagina-inicio')


    // Iniciar Sesión
    cy.contains('Iniciar Sesión').click()
    cy.get('#login-correo').type('ana@worker.com')
    cy.get('#login-password').type('password123')
    cy.get('form').submit()
    cy.screenshot('2-datos-login-ingresados')


    // Verificar que el usuario esté en sesión
    cy.contains('Ana', { timeout: 15000 }).should('be.visible')
    cy.screenshot('3-usuario-logueado')


    // Realizar registro mediante formulario
    cy.visit('https://frontend-gxnova-production.up.railway.app/auth')
    cy.contains('Registrarse').click()

    cy.get('#nombre').type('Juan')
    cy.get('#apellido').type('Perez')
    cy.get('#telefono').type('3001234567')
    cy.get('#rol').select('Trabajador')
    cy.get('#correo').type(`juan.perez.${Date.now()}@example.com`)
    cy.get('#password').type('Password123!')
    cy.get('#confirmPassword').type('Password123!')
    cy.get('button[type="submit"]').click()

    cy.url().should('include', '/auth')
    cy.screenshot('4-registro-exitoso')


    // Consultar un elemento registrado
    cy.visit('https://frontend-gxnova-production.up.railway.app/')
    cy.get('#busqueda-principal').type('lámpara{enter}')
    cy.contains('Arreglar lámpara').click()

    cy.url().should('include', '/detalles/')
    cy.get('h1').should('contain', 'Arreglar lámpara')
    cy.screenshot('5-consulta-elemento')


    // Cerrar sesión
    cy.contains('Ana').click()
    cy.contains('Cerrar Sesión').click()
    cy.contains('Iniciar Sesión').should('be.visible')
    cy.screenshot('6-sesion-cerrada')

  })

})