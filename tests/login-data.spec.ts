import { test, expect } from '../src/fixtures/testFixtures';

import loginData from '../src/data/loginData.json';

import { type LoginCredentials } from '../src/types/loginData.types';

const validUser: LoginCredentials = loginData.validUser;

const lockedUser: LoginCredentials = loginData.lockedUser;

test('Valid user should login successfully',
  async ({ page, loginPage, productPage }) => {

    await loginPage.navigateToLoginPage();
    await loginPage.login(validUser.username,validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
    await expect(productPage.productsTitle).toHaveText('Products');
  }
);

test('Locked user should see an error',async ({ page, loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(lockedUser.username,lockedUser.password);
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  }
);

const invalidUsers = [
  {
    scenario: 'Invalid username',
    username: 'wrong_user',
    password: 'secret_sauce'
  },
  {
    scenario: 'Invalid password',
    username: 'standard_user',
    password: 'wrong_password'
  },
  {
    scenario: 'Both credentials invalid',
    username: 'wrong_user',
    password: 'wrong_password'
  }
];
 for(const usr of invalidUsers){
    test(`Login validation of ${usr.scenario}`,async ({ page, loginPage }) => {
        await loginPage.navigateToLoginPage();
        await loginPage.login(usr.username,usr.password);
        await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
    
 });
 }