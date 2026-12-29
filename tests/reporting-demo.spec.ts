import { test, expect } from '../src/fixtures/testFixtures';

test.skip('Reporting demo - intentional failure', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle('Incorrect Title');

});