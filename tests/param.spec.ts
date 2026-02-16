import { test, expect, Locator } from "@playwright/test";

//test data
const searchItems: string[] = ['laptop', 'smartphone', 'Gift card', 'monitor'];
//using for of loop
/*for (const item of searchItems) {

    test(`Search Test for ${item}`, async ({ page }) => {
        await page.goto("https://demowebshop.tricentis.com/");
        await page.locator('#small-searchterms').fill(item);
        await page.locator("input[value='Search']").click();
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });
    });
}*/

//using forEach loop
/*searchItems.forEach((item) => {
   test(`Search Test for ${item}`, async ({ page }) => {
       await page.goto("https://demowebshop.tricentis.com/");
       await page.locator('#small-searchterms').fill(item);
       await page.locator("input[value='Search']").click();
       await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });

   });
});*/

//describe
test.describe("Searching items", async () => {
    searchItems.forEach((item) => {
        test(`Search Test for ${item}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/");
            await page.locator('#small-searchterms').fill(item);
            await page.locator("input[value='Search']").click();
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });

        });
    });
});