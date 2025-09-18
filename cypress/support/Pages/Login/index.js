const el = require('./elements').ELEMENTS

class Login {

    acessarURL() {
        cy.visit(el.url)
        cy.get(el.imgHomeLogo).should('be.visible')
    }

    preencherEmail(email) {
        cy.get(el.campoEmail).type(email)
    }

    preencherPassword(password) {
        cy.get(el.campoPassword).type(password)
    }

    clicarEmCadastroLogin() {
        cy.get(el.botaoCadastroLogin).click()
    }

    clicarEmLogin() {
        cy.get(el.botaoLogin).click()
    }

    clicarEmLogout() {
        cy.get(el.botaoLogout).click()
    }

    validarUsuarioLogado(nomeUsuario) {
        cy.get(el.labelUsuarioLogado).contains(nomeUsuario).should('be.visible')
    }

    validarErroLogin(erro) {
        cy.get(el.labelErroLogin).contains(erro).should('be.visible')
    }
}
export default new Login()