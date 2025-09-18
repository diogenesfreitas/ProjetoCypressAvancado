const el = require('./elements').ELEMENTS

class Api {

    acessarUrlApiGetListaMarcas() {
        cy.visit(el.urlApiGetAllBrands)
    }

    acessarUrlApiGetListaProdutos() {
        cy.visit(el.urlApiGetAllProductsList)
    }

    acessarUrlApiGetUsuarioPorEmail() {
        cy.visit(el.urlApiGetUserByEmail)
    }
}
export default new Api()