const elLogin = require('./Pages/Login/elements').ELEMENTS

Cypress.Commands.add('acessarUrlBase', (objHome) => {
    //Acesso e validacao navegacao
    objHome.acessarUrlBase()
})

Cypress.Commands.add('validarAcessoUrlBase', (objHome) => {
    objHome.validarNavegacaoPaginaHome()
})

Cypress.Commands.add('clicarEmCadastroLogin', (objHome) => {
    objHome.clicarEmCadastroLogin()
})

Cypress.Commands.add('clicarEmApisTeste', (objHome) => {
    objHome.clicarEmApisTeste()
})

Cypress.Commands.add('cadastrarUsuario', (objCadastro, dadosCadastro, dadosUsuario) => {
    objCadastro.validarLabelNewUser(dadosCadastro.textsCadastro.labelNewUser)
    objCadastro.preencherName(dadosCadastro.dados.name)
    objCadastro.preencherEmail(Cypress.env('email'))
    objCadastro.clicarEmCadastro()
    objCadastro.validarLabelDadosConta(dadosCadastro.textsCadastro.labelDadosConta)
    objCadastro.preencherTitleMr()
    objCadastro.preencherPassword(Cypress.env('senha'))
    objCadastro.preencherDayBirth(dadosUsuario.dayBirth)
    objCadastro.preencherMonthBirth(dadosUsuario.monthBirth)
    objCadastro.preencherYearBirth(dadosUsuario.yearBirth)
    objCadastro.preencherNewsletterCheck()
    objCadastro.preencherOffersCheck()
    objCadastro.preencherFirstName(dadosUsuario.firstName)
    objCadastro.preencherLastName(dadosUsuario.lastName)
    objCadastro.preencherCompany(dadosUsuario.company)
    objCadastro.preencherAddress(dadosUsuario.address)
    objCadastro.preencherAddress2(dadosUsuario.address2)
    objCadastro.preencherCountry(dadosCadastro.dados.country)
    objCadastro.preencherState(dadosUsuario.state)
    objCadastro.preencherCity(dadosUsuario.city)
    objCadastro.preencherZipcode(dadosUsuario.zipcode)
    objCadastro.preencherMobileNumber(dadosUsuario.mobileNumber)
    objCadastro.clicarEmCriarConta()
    objCadastro.validarMensagemContaCriada(dadosCadastro.textsCadastro.mensagemContaCriada)
    objCadastro.clicarEmContinuar()
})

Cypress.Commands.add('realizarLogin', (email, senha) => {
    //Versionamento
    cy.get(elLogin.campoEmail).type(email)
    cy.get(elLogin.campoPassword).type(senha, { log: false })
    cy.get(elLogin.botaoLogin).click()

})

Cypress.Commands.add('realizarLogout', (objLogin) => {
    objLogin.clicarEmLogout()
})

Cypress.Commands.add('validarLogin', (objLogin, usuario) => {
    objLogin.validarUsuarioLogado(usuario)
})

Cypress.Commands.add('validarErroLogin', (objLogin, usuario) => {
    objLogin.validarErroLogin(usuario)
})