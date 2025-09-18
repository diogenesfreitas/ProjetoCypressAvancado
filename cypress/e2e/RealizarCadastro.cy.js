/// <reference types='cypress' />

import Home from '../support/Pages/Home'
import Cadastro from '../support/Pages/Cadastro'
import Login from '../support/Pages/Login'
import { criarUsuario } from '../support/Factories/usuario.js'

describe('Realizar Cadastro', function () {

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

    it("Realizar cadastro com sucesso", function () {

        //Fabrica de dados
        const usuario = criarUsuario()

        //Utilizar Commands 
        cy.cadastrarUsuario(Cadastro, this.cadastro, usuario)
        cy.validarLogin(Login, this.credenciais.textsCredenciais.userLogado)
        cy.realizarLogout(Login)
    })

    it("Realizar cadastro com e-mail/usuário já existente", function () {

        //Page Object
        Cadastro.validarLabelNewUser(this.cadastro.textsCadastro.labelNewUser)
        Cadastro.preencherName(this.cadastro.dados.name)
        Cadastro.preencherEmail(Cypress.env('email'))
        Cadastro.clicarEmCadastro()
        Cadastro.validarUsuarioJaCadastrado(this.cadastro.textsCadastro.labelUsuarioJaCadastrado)
    })
})