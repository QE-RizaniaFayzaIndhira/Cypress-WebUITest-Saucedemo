import LoginPage from '../pages/loginPage';
import InventoryPage from '../pages/inventoryPage';
import CartPage from '../pages/cartPage';

describe('Swag Labs - Add & Remove Cart Flow', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();

  it('should add and remove items from cart successfully', () => {
    // LOGIN
    loginPage.visit();
    loginPage.setUsername('standard_user');
    loginPage.setPassword('secret_sauce');
    loginPage.submit();

    cy.contains('Products').should('be.visible');

    // ADD ITEMS
    inventoryPage.addItems();
    inventoryPage.verifyCartCount(2);

    // GO TO CART AND VERIFY
    inventoryPage.openCart();
    cartPage.verifyCartItems(2);

    // REMOVE ITEMS
    cartPage.continueShopping();
    inventoryPage.removeItems();

    // VERIFY CART EMPTY
    inventoryPage.elements.cartBadge().should('not.exist');
  });
});
