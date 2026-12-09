import { escapeRegExp } from './utils.js';

// Page Object: carrito (/view_cart) y arranque del checkout.
export class CartPage {
  constructor(page) {
    this.page = page;
    this.rows = page.locator('#cart_info_table tbody tr');
    this.productNames = page.locator('#cart_info_table .cart_description h4 a');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.proceedToCheckoutButton = page.locator('.check_out');
    this.loginRequiredModal = page.locator('#checkoutModal');
    this.registerLoginLink = this.loginRequiredModal.getByRole('link', { name: 'Register / Login' });
  }

  async goto() {
    await this.page.goto('/view_cart');
  }

  rowFor(productName) {
    const exactName = this.page.locator('.cart_description h4 a', {
      hasText: new RegExp(`^\\s*${escapeRegExp(productName)}\\s*$`),
    });
    return this.rows.filter({ has: exactName });
  }

  unitPriceCell(productName) {
    return this.rowFor(productName).locator('.cart_price p');
  }

  quantityCell(productName) {
    return this.rowFor(productName).locator('.cart_quantity button');
  }

  totalCell(productName) {
    return this.rowFor(productName).locator('.cart_total_price');
  }

  // Todo lo que NO sea dígito o punto: «Rs. 1000» -> 1000
  async unitPrice(productName) {
    const text = await this.unitPriceCell(productName).innerText();
    return Number(text.replace(/[^0-9.]/g, ''));
  }

  async removeProduct(productName) {
    await this.rowFor(productName).locator('.cart_quantity_delete').click();
  }

  async startCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
