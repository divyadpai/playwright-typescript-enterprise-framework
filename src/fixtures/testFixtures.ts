import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';

type PageFixtures = {
  loginPage: LoginPage;
  productPage: ProductPage;
};

export const test = base.extend<PageFixtures>({

  loginPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await use(loginPage);
  },

  productPage: async ({ page }, use) => {

    const productPage = new ProductPage(page);

    await use(productPage);
  }

});

export { expect } from '@playwright/test';