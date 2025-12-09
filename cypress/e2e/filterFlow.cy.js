import LoginPage from '../pages/loginPage';
import FilterPage from "../pages/filterPage.js";

describe('Swag Labs - Product Filter Test', () => {
  const loginPage = new LoginPage();
  const filterPage = new FilterPage();

  const filterOptions = [
    { value: "az", label: "Name (A to Z)" },
    { value: "za", label: "Name (Z to A)" },
    { value: "lohi", label: "Price (low to high)" },
    { value: "hilo", label: "Price (high to low)" }
  ];

  before(() => {
    loginPage.visit();
    loginPage.setUsername('standard_user');
    loginPage.setPassword('secret_sauce');
    loginPage.submit();
    cy.contains('Products').should('be.visible');
  });

  it("should test all filter options one by one", () => {
    filterOptions.forEach(({ value, label }) => {
      filterPage.selectFilter(value);
      filterPage.verifyFilterLabel(label);
    });
  });
});