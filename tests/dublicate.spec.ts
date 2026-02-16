import { test, expect, Locator } from "@playwright/test";

test("Dublicate Dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdownOptions: Locator = page.locator('#colors>option'); //having dublicate
    //const dropdownOptions: Locator = page.locator('#animals>option'); //not having dublicate

    const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());

    const myset=new Set<string>();  // Not Allowed dublicate
    const dublicates:string[]=[];  // Allowed dublicate

    for(const text of optionsText ){
        if(myset.has(text)){

            dublicates.push(text);
        }else{

            myset.add(text);
        }
    }

    console.log("Dublicates options are :" , dublicates)
    console.log("unique options are :" , myset)




});