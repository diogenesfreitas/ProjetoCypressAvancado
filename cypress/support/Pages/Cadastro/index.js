const el = require('./elements').ELEMENTS

class Cadastro {

    acessarURL() {
        cy.visit(el.url)
        cy.get(el.imgHomeLogo).should('be.visible')
    }

    preencherName(name) {
        cy.get(el.campoName).type(name)
    }

    preencherEmail(email) {
        cy.get(el.campoEmail).type(email)
    }

    preencherTitleMr() {
        cy.get(el.campoTitleMr).click()
    }

    preencherTitleMrs() {
        cy.get(el.campoTitleMrs).click()
    }

    preencherPassword(password) {
        cy.get(el.campoPassword).type(password)
    }

    preencherDayBirth(day) {
        cy.get(el.campoDayBirth).select(day.toString())
    }

    preencherMonthBirth(month) {
        cy.get(el.campoMonthBirth).select(month)
    }

    preencherYearBirth(year) {
        cy.get(el.campoYearBirth).select(year.toString())
    }

    preencherNewsletterCheck() {
        cy.get(el.campoNewsletter).check()
    }

    preencherOffersCheck() {
        cy.get(el.campoOffers).check()
    }

    preencherFirstName(firstName) {
        cy.get(el.campoFirstName).type(firstName)
    }

    preencherLastName(lastName) {
        cy.get(el.campoLastName).type(lastName)
    }

    preencherCompany(company) {
        cy.get(el.campoCompany).type(company)
    }

    preencherAddress(address) {
        cy.get(el.campoAddress).type(address)
    }

    preencherAddress2(address2) {
        cy.get(el.campoAddress2).type(address2)
    }

    preencherCountry(country) {
        cy.get(el.campoCountry).select(country)
    }

    preencherState(state) {
        cy.get(el.campoState).type(state)
    }

    preencherCity(city) {
        cy.get(el.campoCity).type(city)
    }

    preencherZipcode(zipcode) {
        cy.get(el.campoZipcode).type(zipcode)
    }

    preencherMobileNumber(mobileNumber) {
        cy.get(el.campoMobileNumber).type(mobileNumber)
    }

    clicarEmCadastro() {
        cy.get(el.botaoCadastro).click()
    }

    clicarEmCadastroLogin() {
        cy.get(el.botaoCadastroLogin).click()
    }

    clicarEmCriarConta() {
        cy.get(el.botaoCriarConta).click()
    }

    clicarEmContinuar() {
        cy.get(el.botaoContinuar).click()
    }

    clicarEmDeletarConta() {
        cy.get(el.botaoDeletarConta).click()
    }

    validarLabelNewUser(labelNewUser) {
        cy.get(el.labelUsuarioNovo).contains(labelNewUser).should('be.visible')
    }

    validarLabelDadosConta(labelDadosConta) {
        cy.get(el.labelDadosConta).contains(labelDadosConta).should('be.visible')
    }

    validarMensagemContaCriada(sucesso) {
        cy.get(el.labelContaCriada).contains(sucesso).should('be.visible')
    }

    validarMensagemContaDeletada(sucesso) {
        cy.get(el.labelContaDeletada).contains(sucesso).should('be.visible')
    }

    validarUsuarioJaCadastrado(erro) {
        cy.get(el.labelUsuarioJaCadastrado).contains(erro).should('be.visible')
    }

}
export default new Cadastro()