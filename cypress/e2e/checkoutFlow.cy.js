import LoginPage from "../pages/loginPage";
import InventoryPage from "../pages/inventoryPage";
import CartPage from "../pages/cartPage";
import CheckoutPage from "../pages/checkoutPage";

describe("Checkout Flow with POM", () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();

  it("should complete checkout successfully", () => {
    loginPage.visit();
    loginPage.setUsername("standard_user");
    loginPage.setPassword("secret_sauce");
    loginPage.submit();

    cy.contains("Products").should("be.visible");

    inventoryPage.addItems();
    inventoryPage.openCart();
    cartPage.checkoutShopping();

    checkoutPage.fillInfo("Rizania", "Fayza", "12345");
    checkoutPage.continueCheckout();
    checkoutPage.finish();
    checkoutPage.verifyComplete();
  });
});
