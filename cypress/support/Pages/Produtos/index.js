const el = require('./elements').ELEMENTS

class Produtos {

    preencherComentario(comentario) {
        cy.get(el.textComentario).type(comentario)
    }

    preencherNameCard(nameCard) {
        cy.get(el.campoNameCard).type(nameCard)
    }

    preencherCardNumber(cardNumber) {
        cy.get(el.campoCardNumber).type(cardNumber)
    }

    preencherCardCvc(cardCvc) {
        cy.get(el.campoCardCvc).type(cardCvc)
    }

    preencherCardExpiryMonth(cardExpiryMonth) {
        cy.get(el.campoCardExpiryMonth).type(cardExpiryMonth)
    }

    preencherCardExpiryYear(cardExpiryYear) {
        cy.get(el.campoCardExpiryYear).type(cardExpiryYear)
    }

    clicarEmProdutos() {
        cy.get(el.botaoProdutos).click()
    }

    clicarNaCategoriaMen() {
        cy.get(el.botaoCategoriaMen).click()
    }

    clicarEmMenTshirts() {
        cy.get(el.botaoCategoriaMenTshirts).click()
    }

    clicarEmAddProduto() {
        cy.get(el.botaoVerProduto).first().click()
        cy.get(el.botaoAddProduto).first().click()
    }

    clicarEmVerCarrinho() {
        cy.get(el.botaoVerCarrinho).first().click()
    }

    clicarEmCheckOut() {
        cy.get(el.botaoCheckOut).click()
    }

    clicarEmPagar() {
        cy.get(el.botaoPagar).click()
    }

    clicarEmConfirmarPedido() {
        cy.get(el.botaoConfirmarPedido).click()
    }

    clicarEmContinuar() {
        cy.get(el.botaoContinuar).click()
    }

    validarPedidoRealizado(mensagem) {
        cy.get(el.labelPedidoRealizado).contains(mensagem).should('be.visible')
    }
}
export default new Produtos()