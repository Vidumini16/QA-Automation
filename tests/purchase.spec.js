const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

const users = require('../test-data/users');
const checkoutData = require('../test-data/checkoutData');

test('Complete End-to-End Purchase Flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.goto();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await loginPage.verifyLoginSuccess();

    // Add Products
    await productsPage.addBackpack();

    await productsPage.addBikeLight();

    // Verify Cart Count
    await productsPage.verifyCartCount(2);

    // Open Cart
    await productsPage.openCart();

    // Verify Cart Items
    await cartPage.verifyProducts();

    // Checkout
    await cartPage.checkout();

    // Fill Checkout Information
    await checkoutPage.enterInformation(
        checkoutData.customer.firstName,
        checkoutData.customer.lastName,
        checkoutData.customer.postalCode
    );

    await checkoutPage.continueCheckout();

    // Verify Checkout Overview
    await checkoutPage.verifyOverview();

    // Finish Order
    await checkoutPage.finishOrder();

    // Verify Success
    await checkoutPage.verifyOrderCompleted();

});