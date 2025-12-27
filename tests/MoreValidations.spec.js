import { test, expect } from '@playwright/test';

test('Pop up Validations',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto('https://google.com')

    // await page.goBack();
    // await page.goForward();

    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    await page.pause();
     page.on('dialog',dialog=>dialog.accept())
     await page.locator("#confirmbtn").click()

     await page.locator('#mousehover').hover();



     const homeFrame=await page.frameLocator("#courses-iframe")
     await homeFrame.locator("//a[text()='All-Access']").first().click();

     const textCheck=await homeFrame.locator('.text-2xl.font-bold.text-foreground').first().textContent();
     console.log(textCheck)




})