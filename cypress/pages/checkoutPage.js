class CheckoutPage {
  elements = {
    firstName: () => cy.get('[data-test="firstName"]'),
    lastName: () => cy.get('[data-test="lastName"]'),
    postalCode: () => cy.get('[data-test="postalCode"]'),
    continueBtn: () => cy.get('[data-test="continue"]'),
    finishBtn: () => cy.get('[data-test="finish"]'),
    completeMsg: () => cy.get('.complete-header'),
  };

  fillInfo(first, last, zip) {
    this.elements.firstName().type(first);
    this.elements.lastName().type(last);
    this.elements.postalCode().type(zip);
  }

  // 👇 THIS is the function Cypress says is missing
  continueCheckout() {
    this.elements.continueBtn().click();
  }

  finish() {
    this.elements.finishBtn().click();
  }

  verifyComplete() {
    this.elements.completeMsg().should("contain", "Thank you");
  }
}

export default CheckoutPage;
