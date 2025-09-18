/// <reference types='cypress' />

import Home from '../support/Pages/Home'
import Login from '../support/Pages/Login'

describe('Realizar Login', function () {

     beforeEach(function () {

          //Utilizar Commands
          cy.acessarUrlBase(Home)
          cy.validarAcessoUrlBase(Home)
          cy.clicarEmCadastroLogin(Home)

          cy.fixture('cadastroFixture').then((dados) => {
               this.cadastro = dados
          })
          cy.fixture('credenciaisFixture').then((dados) => {
               this.credenciais = dados
          })
     })

     it("Realizar login com sucesso", function () {
          //Utilizar Commands
          //Utilizar Versionamento
          cy.realizarLogin(Cypress.env('email'), Cypress.env('senha'))
          cy.validarLogin(Login, this.credenciais.textsCredenciais.userLogado)
     })

     it("Realizar login com falha de e-mail inválido", function () {
          //Utilizar Commands
          //Utilizar Versionamento
          cy.realizarLogin(Cypress.env('email_invalido'), Cypress.env('senha'))
          cy.validarErroLogin(Login, this.credenciais.textsCredenciais.loginInvalido)
     })

     it("Realizar login com falha de senha inválida", function () {
          //Utilizar Commands
          //Utilizar Versionamento
          cy.realizarLogin(Cypress.env('email'), Cypress.env('senha_invalida'))
          cy.validarErroLogin(Login, this.credenciais.textsCredenciais.loginInvalido)
     })
})