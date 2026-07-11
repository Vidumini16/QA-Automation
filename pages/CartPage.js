const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;

        this.checkoutButton = '#checkout';
    }

    async verifyProducts() {

        await expect(this.page.locator('[data-test="inventory-item"]')).toHaveCount(2);

    }

    async checkout() {
        await this.page.click(this.checkoutButton);
    }

}

module.exports = CartPage;