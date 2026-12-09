import { test, testWithSession, expect, checkoutData } from '../fixtures.js';

// Checkout: SIN reintentos. Cada intento de CP-CHECKOUT-01 crearía un pedido real.

// CP-CHECKOUT-01: el MISMO flujo corre una vez por cada conjunto de datos del JSON.
for (const order of checkoutData.orders) {
  test.describe(`Pedido completo con el conjunto ${order.id}`, () => {
    test.use({ orderData: order });

    test(`CP-CHECKOUT-01: completar el pedido con tarjeta (${order.productName})`, async ({
      checkoutAtBilling: billingPage,
      paymentPage,
    }) => {
      await test.step('Revisar el pedido y escribir el comentario', async () => {
        await expect(billingPage.rowFor(order.productName)).toBeVisible();
        await billingPage.fillComment(order.comment);
      });

      await test.step('Pagar con tarjeta', async () => {
        await billingPage.continueToPayment();
        await paymentPage.payWithCard(checkoutData.card);
      });

      await test.step('Confirmar el pedido y descargar la factura', async () => {
        await expect(paymentPage.orderPlacedTitle).toBeVisible();
        await expect(paymentPage.orderConfirmation).toBeVisible();
        const invoice = await paymentPage.downloadInvoice();
        expect(invoice.suggestedFilename()).toMatch(/invoice/i);
      });
    });
  });
}

// CP-CHECKOUT-02: validación intermedia. Sin sesión la tienda no deja avanzar al checkout.
test('CP-CHECKOUT-02: sin sesión el checkout pide iniciar sesión', async ({
  productPage,
  cartPage,
  page,
  orderData,
}) => {
  await productPage.addProduct(orderData.productName);
  await cartPage.goto();
  await expect(cartPage.rowFor(orderData.productName)).toBeVisible();
  await cartPage.startCheckout();
  await expect(cartPage.loginRequiredModal).toBeVisible();
  await cartPage.registerLoginLink.click();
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
