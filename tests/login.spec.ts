import { test, expect } from '../src/fixtures/testFixtures';
import * as allure from 'allure-js-commons';
import { Logger } from '../src/utils/logger';
import { environment } from '../src/config/environment';

test('Verify successful login to SauceDemo', async ({ page, loginPage, productPage }) => {
    await allure.epic('SauceDemo Automation');
    await allure.feature('Authentication');
    await allure.story('Valid User Login');
    await allure.severity('critical');
    Logger.info('Starting valid login test');
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLoginPage();
    });
    await test.step('Login with valid credentials', async () => {
      await loginPage.login(
        environment.username,
        environment.password
      );
    });
    await test.step('Verify successful login', async () => {
        await expect(page).toHaveURL(/inventory.html/);
        await expect(
        productPage.productsTitle
        ).toHaveText('Products');
    });
    Logger.info('Login test completed successfully');
    });