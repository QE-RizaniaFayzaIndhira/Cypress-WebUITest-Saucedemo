// // cypress/e2e/login_turnstile.cy.js
// describe('Login with Turnstile mocked (STAGING/DEV only)', () => {
//   const testHeaderValue = Cypress.env('TEST_HEADER') || 'secret-token';

//   // Abaikan error eksternal yang tidak penting
//   Cypress.on('uncaught:exception', (err) => {
//     if (err.message && (
//       err.message.includes('Script error') ||
//       err.message.includes('cross origin') ||
//       err.message.includes('messaging/permission-blocked')
//     )) {
//       return false;
//     }
//   });

//   beforeEach(() => {
//     // 1) Tambah header test ke XHR/fetch agar backend tahu ini request test
//     cy.intercept({ url: '**', middleware: true }, (req) => {
//       const rt = req.resourceType;
//       if (rt === 'xhr' || rt === 'fetch') {
//         req.headers['x-test-environment'] = testHeaderValue;
//       }
//       req.continue();
//     });

//     // 2) Mock siteverify (Turnstile verification) agar server menerima token
//     cy.intercept('POST', 'https://challenges.cloudflare.com/turnstile/v0/siteverify', {
//       statusCode: 200,
//       body: { success: true }
//     }).as('mockSiteverify');

//     // 3) Kunjungi halaman dan stub widget Turnstile sebelum script aslinya dijalankan
//     cy.visit('https://app.mesign.id/account/login', {
//       onBeforeLoad(win) {
//         // Stub fungsi turnstile.render jika aplikasi memanggilnya.
//         // Goal: saat aplikasi call render(callback), kita segera panggil callback dengan fake token
//         win.turnstile = {
//           render: (element, options) => {
//             // Jika aplikasi mengharapkan callback, coba temukan property callback
//             const cb = options && (options.callback || options['data-callback']);
//             // set nilai input hidden biasa (nama input bisa berbeda; cek di DOM app)
//             // Delay kecil supaya app hook ke DOM sudah siap
//             setTimeout(() => {
//               try {
//                 // contoh nama input common: "cf-turnstile-response" atau "cf-turnstile-response"
//                 const hidden = win.document.querySelector('input[name="cf-turnstile-response"]');
//                 if (hidden) hidden.value = 'fake-turnstile-token';
//                 if (typeof cb === 'function') {
//                   cb('fake-turnstile-token');
//                 } else if (typeof win.turnstileCallback === 'function') {
//                   // fallback jika app mengikat callback global
//                   win.turnstileCallback('fake-turnstile-token');
//                 }
//               } catch (e) {
//                 // ignore
//               }
//             }, 50);

//             // return a mock widget id
//             return 'mock-widget-id';
//           },
//           // stub other methods if needed
//           getResponse: () => 'fake-turnstile-token'
//         };

//         // juga stub Notification agar tidak minta permission
//         win.Notification = { requestPermission: () => Promise.resolve('denied') };
//       }
//     });

//     // Jika widget/iframe muncul, tunggu menghilang atau lanjut langsung
//     // (opsional) tunggu form terlihat
//     cy.get('form', { timeout: 20000 }).should('be.visible');
//   });

//   it('submits when turnstile is auto-completed by stub', () => {
//     // Isi login
//     cy.get('input[id="emailaddress"]', { timeout: 10000 }).type('star@yopmail.com');
//     cy.get('input[id="password"]', { timeout: 10000 }).type('P455@esign.id');

//     // Jika aplikasi mengandalkan enabling tombol saat token ada,
//     // stub di onBeforeLoad sudah set hidden input / memanggil callback -> tombol seharusnya enabled.
//     cy.contains('button', 'Log In', { timeout: 10000 }).should('not.be.disabled').click();

//     // Pastikan siteverify dipanggil (mock)
//     cy.wait('@mockSiteverify', { timeout: 10000 });

//     // Verifikasi redirect/dashboard
//     cy.url({ timeout: 20000 }).should('include', '/dashboard');
//     cy.contains('Dashboards', { timeout: 20000 }).should('be.visible');
//   });
// });

class LoginPage {
  elements = {
    username: () => cy.get('[data-test="username"]'),
    password: () => cy.get('[data-test="password"]'),
    loginBtn: () => cy.get('[data-test="login-button"]'),
  };

  visit() {
    cy.visit("https://www.saucedemo.com/");
  }

  setUsername(username) {
    if (username) this.elements.username().type(username);
  }

  setPassword(password) {
    if (password) this.elements.password().type(password);
  }

  submit() {
    this.elements.loginBtn().click();
  }
}

export default LoginPage;
