import { test, expect, Locator } from "@playwright/test";

test("Multi Select Dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    //select option from dropdown 

    //await page.locator('#colors').selectOption(['Red','Blue','Green']); //visible text 
    //await page.locator('#colors').selectOption(['red','blue','green']); //by using value attribute
    //await page.locator('#colors').selectOption([{ label: 'Red' }, { label: 'Blue' }, { label: 'Green' }]); //by using label
    // await page.locator('#colors').selectOption([{ index: 3 }, { index: 2 }, { index: 1 }]); //by using index

    // //check number of options in the dropdown count
    const dropdownOptions: Locator = page.locator('#colors>option');
    await expect(dropdownOptions).toHaveCount(7);

    // //check an option present in the dropdown
     const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());
     console.log(optionsText);

     expect(optionsText).toContain('Green');

    // //printing options from the drop down in text format
     for(const option of optionsText){
         console.log(option);
     }

   // await page.waitForTimeout(3000);s

});