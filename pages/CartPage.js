export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', {name}).click()
    await this.page.getByRole('button', {name: 'Add to cart'}).click()
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('banner').getByRole('link', { name: 'Cart' }).click();
    await this.cartHeaderLink.click()
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const product = this.page.getByRole('row', {name})
    await product.getByRole('button', {name: 'Delete'}).click()
    // END
  }

  async clear() {
    // BEGIN
    // END
  }
}

