const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.firstName = '#first-name';
        this.lastName = '#last-name';
        this.postalCode = '#postal-code';

        this.continueBtn = '#continue';
        this.finishBtn = '#finish';

        this.completeHeader = '.complete-header';
    }

    async enterInformation(first, last, zip) {

        await this.page.fill(this.firstName, first);
        await this.page.fill(this.lastName, last);
        await this.page.fill(this.postalCode, zip);

    }

    async continueCheckout() {

        await this.page.click(this.continueBtn);

    }

    async verifyOverview() {

        await expect(this.page).toHaveURL(/checkout-step-two.html/);

    }

    async finishOrder() {

        await this.page.click(this.finishBtn);

    }

    async verifyOrderCompleted() {

        await expect(this.page.locator(this.completeHeader))
            .toHaveText('Thank you for your order!');

    }

}

module.exports = CheckoutPage;