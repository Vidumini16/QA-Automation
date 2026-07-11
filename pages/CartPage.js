const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {

        this.page = page;

        this.checkoutButton = '#checkout';
        this.removeBackpackButton = '#remove-sauce-labs-backpack';
        this.inventoryItem = '[data-test="inventory-item"]';
    }

    async verifyProducts() {

        await expect(this.page.locator(this.inventoryItem)).toHaveCount(2);

    }

    async removeProduct() {

        await this.page.click(this.removeBackpackButton);

    }

    async verifyCartEmpty() {

        await expect(this.page.locator(this.inventoryItem)).toHaveCount(0);
        await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(0);

    }

    async checkout() {

        await this.page.click(this.checkoutButton);

    }

}
module.exports = CartPage;
