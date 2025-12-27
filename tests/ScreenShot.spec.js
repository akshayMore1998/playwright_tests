import { test, expect } from '@playwright/test';

test('Screenshot and visual comparision ',async({page})=>{

      await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    

    await expect(page.locator('#displayed-text')).toBeVisible();
    // await page.locator("#hide-textbox").click();
    await page.locator('#displayed-text').screenshot({path:'partial.png'})
    await page.screenshot({path:'screenshot.png'})
    await expect(page.locator('#displayed-text')).toBeHidden();
    await page.pause();
})

test('Visual Screenshot Testing with privious day',async({page})=>{

    await page.goto("https://www.google.com/")
    expect(await page.screenshot()).toMatchSnapshot('landing.png')
    await page.close()
})