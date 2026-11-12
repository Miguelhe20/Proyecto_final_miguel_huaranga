import { expect } from '@playwright/test';

// Page Object: /checkout, dirección de entrega y facturación + revisión del pedido (estación 3).
export class BillingPage {
  constructor(page) {
    this.page = page;
    this.deliveryLines = page.locator('#address_delivery li:not(:has(h3))');
    this.invoiceLines = page.locator('#address_invoice li:not(:has(h3))');
    this.orderRows = page.locator('#cart_info tbody tr');
    this.commentBox = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  rowFor(productName) {
    return this.orderRows.filter({ hasText: productName });
  }

  // Excepción consciente: espera un ESTADO para sincronizar (no verifica negocio).
  // La tienda carga la dirección de la cuenta después de navegar; se espera a que exista.
  async waitForSavedAddress() {
    await expect(this.deliveryLines.first()).toHaveText(/.+/);
    await expect(this.invoiceLines.first()).toHaveText(/.+/);
  }

  async fillComment(comment) {
    await this.commentBox.fill(comment);
  }

  async continueToPayment() {
    await expect(this.placeOrderLink).toBeEnabled();
    await this.placeOrderLink.click();
    await this.page.waitForURL(/\/payment/);
  }
}
