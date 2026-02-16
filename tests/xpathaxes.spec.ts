import { test, expect, Locator } from "@playwright/test";

test("Xpath axes Demo", async ({ page }) => {
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    console.log(await page.title());    

    //parent axis
    const parentrow: Locator = page.locator("//td[text()='Germany']/parent::tr");
    await expect(parentrow).toContainText("Maria Anders");
    console.log(await parentrow.textContent());

    // ancestor axis
    const ancestorrow: Locator = page.locator("//td[text()='Germany']/ancestor::table");
    await expect(ancestorrow).toHaveAttribute('id', 'customers');

    // following axis
    const followingrow: Locator = page.locator("//td[text()='Germany']/following::td[1]");
    await expect(followingrow).toHaveText("Centro comercial Moctezuma");
    const siblingrow: Locator = page.locator("//td[text()='Germany']/following-sibling::td");
    await expect(siblingrow).toHaveCount(0);

    // preceding axis
    const precedingrow: Locator = page.locator("//td[text()='Germany']/preceding::td[1]");
    await expect(precedingrow).toHaveText("Maria Anders");

    const precedingSibling: Locator = page.locator("//td[text()='Germany']/preceding-sibling::td");
    await expect(precedingSibling).toHaveCount(2);
    await expect(precedingSibling.nth(0)).toHaveText('Alfreds Futterkiste');
    await expect(precedingSibling.nth(1)).toHaveText('Maria Anders');
});