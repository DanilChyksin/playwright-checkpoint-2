export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    const card = this.page
      .locator('a[href^="/products/"]')
      .filter({ has: this.page.getByRole('heading', { name, exact: true }) });
    await card.first().getByRole('heading', { name, exact: true }).click();
    await this.page.getByRole('heading', { name, exact: true, level: 1 }).waitFor();
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async open() {
    await this.page.getByRole('link', { name: 'Cart', exact: true }).click();
  }

  async removeProduct(name) {
    const row = this.page.locator('a[href^="/products/"]').filter({ hasText: name });
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async clear() {
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
  }
}
