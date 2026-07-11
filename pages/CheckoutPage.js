const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.firstName = '#first-name';
        this.lastName = '#last-name';
        this.postalCode = '#postal-code';

        this.continueBtn = '#continue';
        this.finishBtn = '#finish';

        this.errorMessage = '[data-test="error"]';
        this.completeHeader = '.complete-header';
        this.cartItem = '.cart_item';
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

    async verifySummaryItems(expectedCount) {

        await expect(this.page.locator(this.cartItem)).toHaveCount(expectedCount);

    }

    async verifyError(message) {

        await expect(this.page.locator(this.errorMessage)).toContainText(message);

    }

    async finishOrder() {

        await this.page.click(this.finishBtn);

    }

    async verifyOrderCompleted() {

        await expect(this.page.locator(this.completeHeader))
            .toHaveText('Thank you for your order!');

    }

    async verifyOrderNotCompleted() {

        await expect(this.page).not.toHaveURL(/checkout-complete.html/);
        await expect(this.page.locator(this.completeHeader)).not.toBeVisible();

    }

}

module.exports = CheckoutPage;
