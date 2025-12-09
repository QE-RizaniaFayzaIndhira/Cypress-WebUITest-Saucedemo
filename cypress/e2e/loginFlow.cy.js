import LoginPage from '../pages/loginPage';

describe('Swag Labs Login Multiple Case Test', () => {
  const loginPage = new LoginPage();

  // Array test case
  const testCases = [
    { username: 'standard_user', password: 'secret_sauce', expected: 'Products', valid: true },
    { username: 'locked_out_user', password: 'secret_sauce', expected: 'Epic sadface', valid: false },
    { username: 'standard_user', password: 'wrong_pass', expected: 'Epic sadface', valid: false },
    { username: '', password: 'secret_sauce', expected: 'Username is required', valid: false },
    { username: 'standard_user', password: '', expected: 'Password is required', valid: false }
  ];

  // Jalankan semua test case secara dinamis
  testCases.forEach((data) => {
    it(`Login test → username: "${data.username}" | password: "${data.password}"`, () => {
      loginPage.visit();

      if (data.username) loginPage.setUsername(data.username);
      if (data.password) loginPage.setPassword(data.password);

      loginPage.submit();

      if (data.valid) {
        cy.contains(data.expected).should('be.visible');
      } else {
        cy.contains(data.expected).should('be.visible');
      }
    });
  });
});

