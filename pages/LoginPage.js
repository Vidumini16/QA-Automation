const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {
        this.page = page;

        this.username = '#user-name';
        this.password = '#password';
        this.loginButton = '#login-button';
        this.errorMessage = '[data-test="error"]';
        this.menuButton = '#react-burger-menu-btn';
        this.logoutLink = '#logout_sidebar_link';
    }

    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username, password) {
        await this.page.fill(this.username, username);
        await this.page.fill(this.password, password);
        await this.page.click(this.loginButton);
    }

    async clickLogin() {
        await this.page.click(this.loginButton);
    }

    async verifyLoginSuccess() {
        await expect(this.page).toHaveURL(/inventory.html/);
    }

    async verifyError(message) {
        await expect(this.page.locator(this.errorMessage)).toContainText(message);
    }

    async logout() {
        await this.page.click(this.menuButton);
        await this.page.click(this.logoutLink);
    }

    async verifyLogout() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/');
    }

}

module.exports = LoginPage;