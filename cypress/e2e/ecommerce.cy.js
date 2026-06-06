import EcommercePage from "./pages/EcommercePage";
describe('E-commerce Checkout', () => {
    const ecommercePage = new EcommercePage()
    it('should allow user complete checkout', () => {
        ecommercePage.visit()
        ecommercePage.addFourthProductToCart()
        ecommercePage.clickAcessories()
        ecommercePage.addSecondAcessoryToCart()
        ecommercePage.openCart()
        ecommercePage.proceedToCheckout()
        ecommercePage.verifySuccessfulOrder()
    })
})
