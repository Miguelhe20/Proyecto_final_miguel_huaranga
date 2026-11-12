import { test, testWithSession, expect, checkoutData } from '../fixtures.js';

// CP-CHECKOUT-01: el MISMO flujo corre una vez por cada conjunto de datos del JSON.
for (const order of checkoutData.orders) {
  test.describe(`Pedido completo con el conjunto ${order.id}`, () => {
    test.use({ orderData: order });

    test(`CP-CHECKOUT-01: completar el pedido con tarjeta (${order.productName})`, async ({
      checkoutAtBilling: billingPage,
      paymentPage,
    }) => {
      await expect(billingPage.rowFor(order.productName)).toBeVisible();
      await billingPage.fillComment(order.comment);
      await billingPage.continueToPayment();
      await paymentPage.payWithCard(checkoutData.card);
      await expect(paymentPage.orderPlacedTitle).toBeVisible();
      await expect(paymentPage.orderConfirmation).toBeVisible();
      const invoice = await paymentPage.downloadInvoice();
      expect(invoice.suggestedFilename()).toMatch(/invoice/i);
    });
  });
}

// CP-CHECKOUT-02: validación intermedia. Sin sesión la tienda no deja avanzar al checkout.
test('CP-CHECKOUT-02: sin sesión el checkout pide iniciar sesión', async ({
  checkoutCartPage,
  page,
  orderData,
}) => {
  await checkoutCartPage.addProduct(orderData.productName);
  await expect(checkoutCartPage.rowFor(orderData.productName)).toBeVisible();
  await checkoutCartPage.startCheckout();
  await expect(checkoutCartPage.loginRequiredModal).toBeVisible();
  await checkoutCartPage.registerLoginLink.click();
  await expect(page).toHaveURL(/\/login/);
});

// CP-CHECKOUT-03: validación intermedia. Dirección y resumen coherentes antes de pagar.
test('CP-CHECKOUT-03: la dirección de facturación coincide con la de entrega y el resumen muestra el producto', async ({
  checkoutAtBilling: billingPage,
  orderData,
}) => {
  const deliveryText = await billingPage.deliveryLines.allTextContents();
  await expect(billingPage.invoiceLines).toHaveText(deliveryText);
  await expect(billingPage.rowFor(orderData.productName)).toBeVisible();
  await expect(billingPage.placeOrderLink).toBeEnabled();
});

// CP-CHECKOUT-04: sesión guardada. El login no es el objetivo: el contexto ya llega autenticado.
testWithSession(
  'CP-CHECKOUT-04: con la sesión guardada se llega a la dirección sin pasar por el login',
  async ({ checkoutAtBillingWithSession: billingPage, page, orderData }) => {
    await expect(page).toHaveURL(/\/checkout/);
    await expect(billingPage.rowFor(orderData.productName)).toBeVisible();
    await expect(billingPage.placeOrderLink).toBeEnabled();
  },
);
