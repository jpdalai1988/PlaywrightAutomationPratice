import { test, expect, Locator } from "@playwright/test";

test("Text Input Actions", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const textBox: Locator = page.locator('#name');

    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();

    const maxLength: any = await textBox.getAttribute('maxlength');
    expect(maxLength).toBe('15');

    await textBox.fill("John Canedy");
    const enterdValue: string = await textBox.inputValue(); //Return the input value which we have entered in fill method
    expect(enterdValue).toBe("John Canedy1");

    await page.waitForTimeout(3000);

});

//Radio buttons
test("Radion Buttons Actions", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const maleRadio: Locator = page.locator("#male");
    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();

    expect(await maleRadio.isChecked()).toBe(false);
    await maleRadio.check();  //Selecting the radio button

    expect(await maleRadio.isChecked()).toBe(true);
    await expect(maleRadio).toBeChecked();    // prefered  
})

//CheckBox buttons
test("Checkbox Buttons Actions", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const sundayCheckBox: Locator = page.getByLabel('Sunday');


    // await sundayCheckBox.check();  //Selecting the checkbox button

    //  await expect(sundayCheckBox).toBeChecked();  

    //select all the checkboxes
    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const checkboxes: Locator[] = days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);
    /*
    for (const checkbox of checkboxes) {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    // uncheck last 3 checkbox
    for (const checkbox of checkboxes.slice(-3)) {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }

    //Toggle checkbox if check then uncheck or if uncheck then check
    for (const checkbox of checkboxes) {
        if (await checkbox.isChecked()) {
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        } else {
            await checkbox.check();
            await expect(checkbox).toBeChecked();

        }
    }

    // Randomly select check boxes
    const indexes:number[]=[1,3,6];
    for (const i of indexes) {
        await checkboxes[i].check();
        await expect(checkboxes[i]).toBeChecked();
    }
   */
    //select the check box based on the label selected
    const weekname: string="Friday";
    for(const label of days){
        if(label.toLowerCase()===weekname.toLowerCase()){
       const checkbox: Locator=page.getByLabel(label);
       checkbox.check();
       await expect(checkbox).toBeChecked();
        }
    }
    await page.waitForTimeout(3000);
});