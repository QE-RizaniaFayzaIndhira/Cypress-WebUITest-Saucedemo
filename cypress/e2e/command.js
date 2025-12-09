// // cypress/support/commands.js
// Cypress.Commands.add('loginByApi', () => {
//   cy.request({
//     method: 'POST',
//     url: 'https://devapi.mesign.id/api/auth/user', // replace with your actual login endpoint
//     body: {
//       username: 'star@yopmail.com',
//       password: 'P455@esign.id'
//     }
//   }).then((resp) => {
//     window.localStorage.setItem('authToken', resp.body.token);
//   });
// });