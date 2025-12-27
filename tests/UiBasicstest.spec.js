import { test, expect } from '@playwright/test';


test.only('Browser fixturePlaywright test',async ({browser})=>{

    //playwright code 
    //chrome //plugins //extentions 

    const context=await browser.newContext();
    const page =await context.newPage();
    // page.route("**/*.{jpg,png,jpeg}",route=>route.abort())

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.on('request',request=>console.log(request.url()))
     await page.on('response',response=>console.log(response.url()+" "+response.status()))
    console.log("1st test executed");
    const userName=page.locator("#username")
    const password=page.locator("#password")
    const signInBtn=page.locator("#signInBtn")
    const cardTitles=page.locator(".card-body a");

    //type and 2nd is fill
    //type is deprecated in updated version of playwright

    await userName.fill("rahulshettyacademy");
    await page.locator("#password").fill("learning");
    await page.locator("#signInBtn").click();
    const errorMsg=await page.locator("[style*=block]").textContent();
    console.log(errorMsg);

    await expect (page.locator("[style*=block]")).toContainText("Incorrect");

    await userName.fill("");//wiped out existing content 
    await userName.fill("rahulshettyacademy");
    await password.fill("learning");
    await signInBtn.click();

    // console.log(await cardTitles.nth(0).textContent());
    // console.log(await cardTitles.first().textContent());

    const allTitles=await cardTitles.allTextContents()
    console.log(allTitles)



});


test('page fixture Playwright test',async ({page})=>{

 
    await page.goto('https://google.com/');
    console.log("2nd test executed");
    console.log(await page.title());

    
    await expect (page).toHaveTitle('Google');

});