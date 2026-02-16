import { test, expect, Locator } from "@playwright/test";

test("AutoSuggestions Dropdown", async ({ page }) => {
    await page.goto("https://www.flipkart.com/");
    await page.locator("input[name='q']").fill("smart");  //Search Text
    await page.waitForTimeout(3000);

    const options: Locator = page.locator("ul>li");
    const count = await options.count();
    console.log("Number of Suggestions options: ", count);  //8

    console.log('printing all the suggestions..........');

    for (let i = 0; i < count; i++) {
        // console.log(await options.nth(i).innerText());
        console.log(await options.nth(i).textContent());
    }

    //select or click on the smartphone option q
    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).innerText();
        if (text === 'smartphone') {
            options.nth(i).click();
            break;
        }
    }


});