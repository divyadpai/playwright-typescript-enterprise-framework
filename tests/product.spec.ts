import { test, expect } from '../src/fixtures/testFixtures';
import { Logger } from '../src/utils/logger';
import * as allure from 'allure-js-commons';
import { environment } from '../src/config/environment';

test('Verify products and add item to cart',async ({ page, loginPage, productPage }) =>{
    await allure.epic('SauceDemo Automation');
    await allure.feature('Products Page');
    await allure.story('Add items to Cart in Products page');
    await allure.severity('critical');
    Logger.info('Starting Add items to cart test');
    await test.step('Login as a valid user', async () => {
      await loginPage.navigateToLoginPage();
       await loginPage.login(
        environment.username,
        environment.password
      );
    });
    await test.step('Verify Products Page is open', async () => {
    await expect(productPage.productsTitle).toHaveText('Products');});
    await test.step('Verify Products count is correct', async () => {
    const productCount = await productPage.getProductsCount();
    await expect(productCount).toBe(6);});
    await test.step('Verify Add Item to cart', async () => {
    await productPage.addProductToCart('Sauce Labs Onesie');});
    await test.step('Open the Cart', async () => {
    await productPage.navigateToCart();});
    await test.step('Verify the Cart is open', async () => {
    await expect(page).toHaveURL('/cart.html');});
    await test.step('Verify the product added in cart', async () => {
    await expect(page.locator('.cart_item').filter({hasText:'Sauce Labs Onesie'})).toBeVisible();});
    Logger.info('Add items to cart test completed successfully');   

    });