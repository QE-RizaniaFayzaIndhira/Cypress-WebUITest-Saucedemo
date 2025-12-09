class CartPage {
  elements = {
    cartItem: () => cy.get('.cart_item'),
    continueShoppingBtn: () => cy.get('[data-test="continue-shopping"]'),
    checkoutShoppingBtn: () => cy.get('[data-test="checkout"]'),
  };

  verifyCartItems(count) {
    this.elements.cartItem().should('have.length', count);
  }

  continueShopping() {
    this.elements.continueShoppingBtn().click();
  }

  checkoutShopping() {
    this.elements.checkoutShoppingBtn().click();
  }
}

export default CartPage;

