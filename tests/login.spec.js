const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const users = require('../test-data/users');

test.describe('Login Feature', () => {

    test('Happy Path - Login with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await loginPage.verifyLoginSuccess();

    });

    test('Invalid Login - Wrong username and password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            users.invalidUser.username,
            users.invalidUser.password
        );

        await loginPage.verifyError(
            'Epic sadface: Username and password do not match any user in this service'
        );

    });

    test('Empty Username and Password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.clickLogin();

        await loginPage.verifyError(
            'Epic sadface: Username is required'
        );

    });

    test('Logout successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await loginPage.logout();

        await loginPage.verifyLogout();

    });

});