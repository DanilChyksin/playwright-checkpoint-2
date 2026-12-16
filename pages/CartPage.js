export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', { name }).click()
    await this.page.getByRole('button', { name: 'Add to cart' }).click()
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Cart' }).click()
    // END
  }

  async removeProduct(name) {
    // BEGIN
     const row = this.page.getByRole('row', { name }).or(
      this.page.locator('li, tr, div').filter({
        has: this.page.getByText(name, { exact: true }),
      }).filter({
        has: this.page.getByRole('button', { name: 'Delete' }),
      })
    ).first()

    await row.getByRole('button', { name: 'Delete' }).click()
    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click()
    // END
  }
}

