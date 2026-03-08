import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.amazon.com/', { waitUntil: 'domcontentloaded' });

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Amazon/);
  test.setTimeout(10000)
  await page.locator('[aria-label="Expand to Change Language or Country"]').first().click()
  await page.locator('#nav-flyout-icp').waitFor({ state: 'visible' })
  const languageList = await page.locator('#nav-flyout-icp').filter({ has: page.locator('ul[role="list"]') }).locator('span.nav-text')
  for(let lang of await languageList.all()){
    await lang.filter({hasText:'español - ES'})
  }
});

