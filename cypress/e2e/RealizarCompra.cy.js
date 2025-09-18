/// <reference types='cypress' />

import Home from '../support/Pages/Home'
import Login from '../support/Pages/Login'
import Produtos from '../support/Pages/Produtos'

describe('Realizar Compra', function () {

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

    it("Realizar compra na categoria Men - Tshirts", function () {

        //Utilizar Commands
        //Utilizar Versionamento
        cy.realizarLogin(Cypress.env('email'), Cypress.env('senha'))
        cy.validarLogin(Login, this.credenciais.textsCredenciais.userLogado)

        //Page Object
        Produtos.clicarEmProdutos()
        Produtos.clicarNaCategoriaMen()
        Produtos.clicarEmMenTshirts()
        Produtos.clicarEmAddProduto()
        Produtos.clicarEmVerCarrinho()
        Produtos.clicarEmCheckOut()
        Produtos.preencherComentario(this.cadastro.textsPedido.comentario)
        Produtos.clicarEmPagar()
        Produtos.preencherNameCard(this.cadastro.pagamento.nameCard)
        Produtos.preencherCardNumber(this.cadastro.pagamento.cardNumber)
        Produtos.preencherCardCvc(this.cadastro.pagamento.CardCvc)
        Produtos.preencherCardExpiryMonth(this.cadastro.pagamento.cardExpiryMonth)
        Produtos.preencherCardExpiryYear(this.cadastro.pagamento.cardExpiryYear)
        Produtos.clicarEmConfirmarPedido()
        Produtos.validarPedidoRealizado(this.cadastro.textsPedido.labelPedidoRealizado)
        Produtos.clicarEmContinuar()

        //Utilizar Commands
        cy.realizarLogout(Login)
    })
})