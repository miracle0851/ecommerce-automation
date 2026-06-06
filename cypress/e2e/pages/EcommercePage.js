class EcommercePage {
    visit() {
        cy.visit('https://qaarena.online/arena/simulator/ecommerce')
    }
    addFourthProductToCart() {
        cy.contains('Yoga Mat')
            .parents()
            .contains('Add to Cart')
            .click()
    }
    clickAcessories() {
        cy.scrollTo('top')
        cy.contains('Accessories', { timeout: 10000 })
        .click()
    
    }
    addSecondAcessoryToCart() {
        cy.contains('Sunglasses')
            .parents()
            .contains('Add to Cart')
            .click()
    }

    openCart() {
        cy.contains('Cart').click()
    }
    proceedToCheckout() {
        cy.contains('Proceed to Checkout').click()
    }
    verifySuccessfulOrder() {
        cy.contains('Order Placed Successfully')
        .should('be.visible') 
    }

}
export default EcommercePage