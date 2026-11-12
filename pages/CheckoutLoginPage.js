import { LoginPage } from './LoginPage.js';

// Page Object: inicio de sesión dentro del flujo de checkout (estación 2).
// Reutiliza LoginPage (goto, login) y solo agrega lo que el checkout necesita comprobar.
export class CheckoutLoginPage extends LoginPage {
  constructor(page) {
    super(page);
    this.loggedInAs = page.getByText('Logged in as');
  }
}
