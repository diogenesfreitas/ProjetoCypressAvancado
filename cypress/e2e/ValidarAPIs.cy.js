/// <reference types='cypress' />

const elApi = require('../support/Pages/API/elements.js').ELEMENTS

describe('Validar Execução de APIs', function () {

    it("Validar Execução da API Obter Marcas", function () {
        cy.request({
            method: elApi.metodoGet,
            url: elApi.urlApiGetAllBrands,
        }).as('marcas')

        cy.get('@marcas').should((response) => {
            expect(response.status).to.eq(200);
            expect(response).to.have.property('headers')
            expect(response).to.have.property('body')
        }).its('body').should('include', 'brands')
    })

    it("Validar Execução da API Obter Produtos", function () {
        cy.request({
            method: elApi.metodoGet,
            url: elApi.urlApiGetAllProductsList,
        }).as('produtos')

        cy.get('@produtos').should((response) => {
            expect(response.status).to.eq(200);
            expect(response).to.have.property('headers')
            expect(response).to.have.property('body')
        }).its('body').should('include', 'products')
    })

    it("Validar Execução da API Obter Usuário por E-mail", function () {
        cy.request({
            method: elApi.metodoGet,
            url: elApi.urlApiGetUserByEmail,
            qs: { email: Cypress.env('email') },
        }).as('usuario')

        cy.get('@usuario').should((response) => {
            expect(response.status).to.eq(200);
            expect(response).to.have.property('headers')
            expect(response).to.have.property('body')
        }).its('body').should('include', 'user')
    })
})