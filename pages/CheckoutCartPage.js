// Page Object: productos y carrito (estación 1 del checkout).
// La clase HACE; los expect viven en el test.
export class CheckoutCartPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('.product-image-wrapper');
    this.addToCartButton = page.locator('button.cart');
    this.viewCartLink = page.locator('#cartModal').getByRole('link', { name: 'View Cart' });
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('.check_out');
    this.loginRequiredModal = page.locator('#checkoutModal');
    this.registerLoginLink = this.loginRequiredModal.getByRole('link', { name: 'Register / Login' });
  }

  rowFor(productName) {
    return this.cartRows.filter({ hasText: productName });
  }

  async addProduct(productName) {
    await this.page.goto('/products');
    await this.productCards
      .filter({ hasText: productName })
      .getByRole('link', { name: 'View Product' })
      .click();
    await this.page.waitForURL(/\/product_details\//);
    await this.addToCartButton.click();
    await this.viewCartLink.click();
    await this.page.waitForURL(/\/view_cart/);
  }

  async startCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
