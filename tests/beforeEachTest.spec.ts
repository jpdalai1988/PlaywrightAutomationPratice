import { test, expect } from '@playwright/test';

test.describe('Test Automation Practice Flows', () => {

  test.beforeEach(async ({ page }) => {
    console.log('🔹 Launching test setup');

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForLoadState('domcontentloaded');

  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log('🔹 Running cleanup');

    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
      });
      console.log('📸 Screenshot captured (failure)');
    }

    await page.close();
  });

  /* ---------------------------------------------------- */
  /* ✅ TEST FLOW 1 → Form Interaction */
  /* ---------------------------------------------------- */

  test('Fill user form and validate input', async ({ page }) => {

    await page.fill('#name', 'Jitendra');
    await page.fill('#email', 'jitendra@test.com');
    await page.fill('#phone', '9876543210');
    await page.fill('#textarea', 'Playwright automation test');

    // Select gender
    await page.check('#male');

    // Select days
    await page.check('#monday');
    await page.check('#sunday');

    // Assertions
    await expect(page.locator('#name')).toHaveValue('Jitendra');
    await expect(page.locator('#male')).toBeChecked();
    await expect(page.locator('#monday')).toBeChecked();
  });

  /* ---------------------------------------------------- */
  /* ✅ TEST FLOW 2 → Web Table Validation */
  /* ---------------------------------------------------- */

  test('Validate web table data', async ({ page }) => {

    const table = page.locator('#HTML1 table');

    // Validate table visible
    await expect(table).toBeVisible();

    // Validate specific cell
    const cellValue = table.locator('tr:nth-child(2) td:nth-child(1)');
    await expect(cellValue).toHaveText('Learn Selenium');

    // Count rows
    const rows = table.locator('tr');
    const rowCount = await rows.count();

    console.log(`✅ Row Count: ${rowCount}`);
    expect(rowCount).toBeGreaterThan(1);
  });

});