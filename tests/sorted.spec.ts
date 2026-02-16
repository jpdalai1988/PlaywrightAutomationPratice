import { test, expect, Locator } from "@playwright/test";

test("Sorted  Dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // //check number of options in the dropdown count
    const dropdownOptions: Locator = page.locator('#animals>option');

    // //check an option present in the dropdown
    const optionsText: string[] = (await dropdownOptions.allTextContents()).map(text => text.trim());
    console.log(optionsText);
    const originalList: string[] = [...optionsText];
    const sortedList: string[] = [...optionsText].sort();
    console.log(originalList);
    console.log(sortedList);
    expect(originalList).toEqual(sortedList);


    await page.waitForTimeout(3000);

});