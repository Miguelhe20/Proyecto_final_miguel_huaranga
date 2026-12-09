import { escapeRegExp } from './utils.js';

// Page Object: listado de productos, detalle y aviso «Added!» (flujo de carrito).
export class ProductPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('.product-image-wrapper');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');
    this.addedModal = page.locator('#cartModal');
    this.continueShoppingButton = this.addedModal.getByRole('button', { name: 'Continue Shopping' });
  }

  async goto() {
    await this.page.goto('/products');
  }

  // Nombre EXACTO: «Blue Top» no debe coincidir con otros productos parecidos.
  async openProduct(productName) {
    await this.goto();
    const exactName = this.page.locator('.productinfo p', {
      hasText: new RegExp(`^\\s*${escapeRegExp(productName)}\\s*$`),
    });
    await this.productCards
      .filter({ has: exactName })
      .getByRole('link', { name: 'View Product' })
      .click();
    await this.page.waitForURL(/\/product_details\//);
  }

  // Deja visible el aviso «Added!»; el test o la fixture decide qué hacer después.
  async addProduct(productName, quantity = 1) {
    await this.openProduct(productName);
    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
    await this.addedModal.waitFor({ state: 'visible' });
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    await this.addedModal.waitFor({ state: 'hidden' });
  }

  async addProducts(productNames) {
    for (const productName of productNames) {
      await this.addProduct(productName);
      await this.continueShopping();
    }
  }
}
