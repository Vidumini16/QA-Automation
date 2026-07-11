const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

const users = require('../test-data/users');
const checkoutData = require('../test-data/checkoutData');

test.describe('Task 3 - Purchase Flow', () => {

    test('TC009 - Complete Purchase', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.addBikeLight();
        await productsPage.verifyCartCount(2);

        await productsPage.openCart();
        await cartPage.verifyProducts();

        await cartPage.checkout();
        await checkoutPage.enterInformation(
            checkoutData.customer.firstName,
            checkoutData.customer.lastName,
            checkoutData.customer.postalCode
        );
        await checkoutPage.continueCheckout();

        await checkoutPage.verifyOverview();
        await checkoutPage.finishOrder();
        await checkoutPage.verifyOrderCompleted();

    });

    test('TC010 - Verify Cart Badge', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.addBikeLight();

        await productsPage.verifyCartCount(2);

    });

    test('TC011 - Verify Checkout Summary', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.addBikeLight();
        await productsPage.openCart();

        await cartPage.checkout();
        await checkoutPage.enterInformation(
            checkoutData.customer.firstName,
            checkoutData.customer.lastName,
            checkoutData.customer.postalCode
        );
        await checkoutPage.continueCheckout();

        await checkoutPage.verifyOverview();
        await checkoutPage.verifySummaryItems(2);

    });

    test('TC012 - Checkout without First Name', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.openCart();
        await cartPage.checkout();

        await checkoutPage.enterInformation(
            '',
            checkoutData.customer.lastName,
            checkoutData.customer.postalCode
        );
        await checkoutPage.continueCheckout();

        await checkoutPage.verifyError('First Name is required');

    });

    test('TC013 - Checkout without Last Name', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.openCart();
        await cartPage.checkout();

        await checkoutPage.enterInformation(
            checkoutData.customer.firstName,
            '',
            checkoutData.customer.postalCode
        );
        await checkoutPage.continueCheckout();

        await checkoutPage.verifyError('Last Name is required');

    });

    test('TC014 - Checkout without Postal Code', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.openCart();
        await cartPage.checkout();

        await checkoutPage.enterInformation(
            checkoutData.customer.firstName,
            checkoutData.customer.lastName,
            ''
        );
        await checkoutPage.continueCheckout();

        await checkoutPage.verifyError('Postal Code is required');

    });

    test('TC015 - Remove Product Before Checkout', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.addBackpack();
        await productsPage.openCart();

        await cartPage.removeProduct();
        await cartPage.verifyCartEmpty();

    });

    test('TC016 - Checkout with Empty Cart', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login(users.standardUser.username, users.standardUser.password);
        await loginPage.verifyLoginSuccess();

        await productsPage.openCart();
        await cartPage.verifyCartEmpty();

        await cartPage.checkout();
        await checkoutPage.enterInformation(
            checkoutData.customer.firstName,
            checkoutData.customer.lastName,
            checkoutData.customer.postalCode
        );
        await checkoutPage.continueCheckout();

        await expect(page.locator('.cart_item')).toHaveCount(0);
        await checkoutPage.finishOrder();
        await checkoutPage.verifyOrderNotCompleted();

    });

});
