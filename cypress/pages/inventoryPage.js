class InventoryPage {
  elements = {
    addBackpack: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
    addBikeLight: () => cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]'),
    removeBackpack: () => cy.get('[data-test="remove-sauce-labs-backpack"]'),
    removeBikeLight: () => cy.get('[data-test="remove-sauce-labs-bike-light"]'),
    cartIcon: () => cy.get('.shopping_cart_link'),
    cartBadge: () => cy.get('.shopping_cart_badge'),
    itemNames: () => cy.get('.inventory_item_name'),
    itemPrices: () => cy.get('.inventory_item_price')
  };

  addItems() {
    this.elements.addBackpack().click();
    this.elements.addBikeLight().click();
  }

  removeItems() {
    this.elements.removeBackpack().click();
    this.elements.removeBikeLight().click();
  }

  openCart() {
    this.elements.cartIcon().click();
  }

  verifyCartCount(expectedCount) {
    this.elements.cartBadge().should('have.text', expectedCount.toString());
  }

  getItemNames() {
    return this.elements.itemNames().then(($els) =>
      Cypress._.map($els, 'innerText')
    );
  }

  getItemPrices() {
    return this.elements.itemPrices().then(($els) =>
      Cypress._.map($els, (el) => parseFloat(el.innerText.replace('$', '')))
    );
  }
}

export default InventoryPage;

