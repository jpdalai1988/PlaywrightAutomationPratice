import { test, expect, Locator } from "@playwright/test";

test("Xpath Demo", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const logo: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    //multiple elements using dynamic xpath(contains)
    const productName: Locator = page.locator("//h2/a[contains(@href,'computer')]");
    const productCount: number = await productName.count();

    console.log("Number of computer count: ", productCount);
    expect(productCount).toBeGreaterThan(0);
   // console.log(await productName.textContent());  //Error- strict mode violation
    console.log("First Computer Name: ", await productName.first().textContent());
    console.log("Last Computer Name: ", await productName.last().textContent());
    console.log("Nth Computer Name: ", await productName.nth(1).textContent());

    let productTitles:string[]=await productName.allTextContents(); //array of matched product
    console.log("All computer realted product titles", productTitles);
    for(let pt of productTitles ){
        console.log(pt);
    }

    //last()
    const  lastitem:Locator=page.locator("//div[@class='column follow-us']//li[last()]");
    await expect(lastitem).toBeVisible();
    console.log("Text is present in last element : ",await lastitem.textContent() );

    //Position()
const  positionitem:Locator=page.locator("//div[@class='column follow-us']//li[position()=3]");
    await expect(positionitem).toBeVisible();
    console.log("Text is present in position element : ",await positionitem.textContent() );

})
