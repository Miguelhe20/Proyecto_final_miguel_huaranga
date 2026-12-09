import { test, expect, cartData } from '../fixtures.js';

test.describe('Carrito', () => {
  // El carrito no crea pedidos: se permite un reintento para clasificar pruebas inestables.
  test.describe.configure({ retries: 1 });

  // CP-CARRITO-01: el mismo flujo corre una vez por cada producto/cantidad del JSON.
  for (const { productName, quantity } of cartData.items) {
    test(`CP-CARRITO-01: agregar ${quantity} unidad(es) de ${productName} muestra cantidad y total`, async ({
      productPage,
      cartPage,
    }) => {
      await productPage.addProduct(productName, quantity);
      await cartPage.goto();

      const unitPrice = await cartPage.unitPrice(productName);
      await expect(cartPage.rowFor(productName)).toBeVisible();
      await expect(cartPage.quantityCell(productName)).toHaveText(String(quantity));
      await expect(cartPage.totalCell(productName)).toContainText(String(unitPrice * quantity));
    });
  }

  test('CP-CARRITO-02: varios productos distintos quedan en el carrito', async ({
    productPage,
    cartPage,
  }) => {
    await productPage.addProducts(cartData.multiple);
    await cartPage.goto();

    await expect(cartPage.rows).toHaveCount(cartData.multiple.length);
    // Sin depender del orden en que la tienda los lista.
    await expect
      .poll(async () => (await cartPage.productNames.allTextContents()).sort())
      .toEqual([...cartData.multiple].sort());
  });

  test('CP-CARRITO-03: eliminar el único producto deja el carrito vacío', async ({
    productPage,
    cartPage,
  }) => {
    await productPage.addProduct(cartData.toRemove);
    await cartPage.goto();
    await expect(cartPage.rowFor(cartData.toRemove)).toBeVisible();

    await cartPage.removeProduct(cartData.toRemove);

    await expect(cartPage.emptyCartMessage).toBeVisible();
    await expect(cartPage.rows).toHaveCount(0);
  });
});
