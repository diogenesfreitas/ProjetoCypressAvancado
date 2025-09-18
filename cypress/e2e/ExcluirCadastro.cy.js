/// <reference types='cypress' />

import Home from '../support/Pages/Home'
import Cadastro from '../support/Pages/Cadastro'
import Login from '../support/Pages/Login'
import { criarUsuario } from '../support/Factories/usuario.js'

describe('Excluir Cadastro', function () {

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

    it("Deletar conta de usuário", function () {

        //Fabrica de dados
        const usuario = criarUsuario()

        //Utilizar Commands
        cy.cadastrarUsuario(Cadastro, this.cadastro, usuario)
        cy.validarLogin(Login, this.credenciais.textsCredenciais.userLogado)

        //Page Object
        Cadastro.clicarEmDeletarConta()
        Cadastro.validarMensagemContaDeletada(this.cadastro.textsCadastro.mensagemContaDeletada)
        Cadastro.clicarEmContinuar()
    })
})