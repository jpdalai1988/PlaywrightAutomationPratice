 import { test,expect} from "@playwright/test";

 test("Verify page title", async({page})=>{
  await  page.goto("https://practicetestautomation.com/practice-test-login/");
    let title:string=await page.title();
    console.log("Title is:" ,title);
    await expect(page).toHaveTitle("Test Login | Practice Test Automation");
   

 })