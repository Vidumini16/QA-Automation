const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const users = require('../test-data/users');

test.describe('Task 2 - Login Flow', () => {

    test('TC001 - Login successfully with standard_user', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await loginPage.verifyLoginSuccess();

    });

    test('TC002 - Logout successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await loginPage.logout();

        await loginPage.verifyLogout();

    });

    test('TC003 - Login with invalid username', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            "wrong_user",
            "secret_sauce"
        );

        await loginPage.verifyError(
            "Epic sadface: Username and password do not match any user in this service"
        );

    });

    test('TC004 - Login with invalid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            "standard_user",
            "wrong_password"
        );

        await loginPage.verifyError(
            "Epic sadface: Username and password do not match any user in this service"
        );

    });

    test('TC005 - Login with empty username and password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.clickLogin();

        await loginPage.verifyError(
            "Epic sadface: Username is required"
        );

    });

    test('TC006 - Login with username only', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            "standard_user",
            ""
        );

        await loginPage.verifyError(
            "Epic sadface: Password is required"
        );

    });

    test('TC007 - Login with password only', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            "",
            "secret_sauce"
        );

        await loginPage.verifyError(
            "Epic sadface: Username is required"
        );

    });

    test('TC008 - Login with invalid username and password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login(
            "abc",
            "abc"
        );

        await loginPage.verifyError(
            "Epic sadface: Username and password do not match any user in this service"
        );

    });

});
