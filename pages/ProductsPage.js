const { expect } = require('@playwright/test');

class ProductsPage {

    constructor(page) {
        this.page = page;

        this.cartBadge = '.shopping_cart_badge';
        this.cartIcon = '.shopping_cart_link';
    }

    async addBackpack() {
        await this.page.click('#add-to-cart-sauce-labs-backpack');
    }

    async addBikeLight() {
        await this.page.click('#add-to-cart-sauce-labs-bike-light');
    }

    async verifyCartCount(count) {
        await expect(this.page.locator(this.cartBadge)).toHaveText(count.toString());
    }

    async openCart() {
        await this.page.click(this.cartIcon);
    }

}

module.exports = ProductsPage;