export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.locator('.card', { hasText: name }).click();
    await this.page.waitForURL(/\/products\/\d+/);
    await this.page.getByRole('button', { name: 'Add to cart' }).first().click();
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const productRow = this.page.getByRole('link').filter({
      has: this.page.getByText(name, { exact: true }),
    }).filter({
      has: this.page.getByRole('button', { name: 'Delete' }),
    });
    await productRow.getByRole('button', { name: 'Delete' }).click();
    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
    // END
  }
}
