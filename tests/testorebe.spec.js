import test, { expect } from "@playwright/test";


const url="https://szit.hu/m/testorebe/";

test.describe('Testorebe tesztelés', () => {
    test('title', async ({ page }) => {
      await page.goto(url);
      await expect(page).toHaveTitle('Testorebeang');
    });
    test('h1,h2', async ({ page }) => {
      await page.goto(url);
      const h1element = page.locator('h1').getByText('teStoreBe');
      const h2element = page.locator('h2');
      await expect(h1element).toContainText('teStoreBe');
      await expect(h2element).toContainText('Belépési adatok');
    //   await expect(h1element).toContainText('GitHub');
    });
    test('login gomb', async ({ page }) => {
      await page.goto(url);
      await page.click('text=Belépés');
      await expect(page).toHaveURL('https://szit.hu/m/testorebe/login');
    });
    test('bejelentkezes utan termekek', async ({ page }) => {
      await page.goto(url);
      await page.locator('a:has-text("Belépés")').click();
      await page.locator('#username').fill('admin');
      await page.locator('#password').fill('titok');
      await page.locator('button:has-text("Belépés")').click();
      await expect(page).toHaveURL('https://szit.hu/m/testorebe/products');
    });
})