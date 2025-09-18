const el = require('./elements').ELEMENTS

class Home {

    acessarUrlBase() {
        cy.visit(el.url)
    }

    validarNavegacaoPaginaHome() {
        cy.contains('.nav a', 'Login').should('have.attr', 'href', '/login').get(el.imgHomeLogo, { timeout: 10000 }).should('be.visible')
    }

    clicarEmProdutos() {
        cy.get(el.botaoProdutos).click()
    }

    clicarEmVerCarrinho() {
        cy.get(el.botaoVerCarrinho).click()
    }

    clicarEmCadastroLogin() {
        cy.get(el.botaoCadastroLogin).click()
    }

    clicarEmCasosDeTeste() {
        cy.get(el.botaoCasosDeTeste).click()
    }

    clicarEmApisTeste() {
        cy.get(el.botaoApisTeste).click()
    }

    clicarEmTutoriais() {
        cy.get(el.botaoTutoriais).click()
    }

    clicarEmContate() {
        cy.get(el.botaoContate).click()
    }

}
export default new Home()