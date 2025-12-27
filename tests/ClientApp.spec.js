import { test, expect } from '@playwright/test';


test('Browser fixturePlaywright test',async ({browser})=>{

    //playwright code 
    //chrome //plugins //extentions 

    const context=await browser.newContext();
    const page =await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log("1st test executed");
    const userName=page.locator("#username")
    const password=page.locator("#password")
    const signInBtn=page.locator("#signInBtn")
    const cardTitles=page.locator(".card-body a");

    //type and 2nd is fill
    //type is deprecated in updated version of playwright

     const loginMail=page.locator("//input[@id='userEmail']")
    const loginPassword=page.locator("//input[@id='userPassword']")
    const loginBtn2=page.locator("#login")
    await loginMail.fill("akshay@abcd.com");
    await loginPassword.fill("John@1234");
    await loginBtn2.click();


    await page.waitForLoadState('networkidle');
    // await page.waitForSelector(".card-body b");
    await page.locator(".card-body b").first().waitFor();
    const allTitle=await page.locator(".card-body b").allTextContents();
    console.log(allTitle);

   

});


test.only('UI Controls Select DropDown',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const loginMail=page.locator("#username")
    const loginPassword=page.locator("#password")
    const terms=    page.locator("#terms")
    const loginBtn2=page.locator("#signInBtn")
    const DropDown=page.locator("select.form-control");




    await loginMail.fill("akshay@abcd.com");
    await loginPassword.fill("John@1234");
    await terms.check();
    await expect(terms).toBeChecked();
    await terms.uncheck();
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    // await expect( page.locator(".radiotextsty").last()).tobeChecked();
    console.log( await  page.locator(".radiotextsty").last().isChecked());
    await expect( page.locator(".radiotextsty").first()).not.toBeChecked();

    //assetion 
   
    console.log( await  page.locator("#terms").isChecked());
    // expect (await page.terms.isChecked()).toBeTruthy();
    


    await DropDown.selectOption("consult");
    const documentlink=page.locator(".blinkingText")

    await expect(documentlink).toHaveAttribute("class","blinkingText")

    await loginBtn2.click();

    
    // await page.pause();


    

})


test('child window handling ',async({browser})=>{


    const context=await browser.newContext();
    const page =await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentlink=page.locator(".blinkingText");

    const [newPage]=await Promise.all([
    context.waitForEvent('page'),//listen to any new pages to opn //pending,rejected,fulfilled
    documentlink.click()])
    
    const text=await newPage.locator("//p[@class='im-para red']").textContent();
    const arrayText=text.split("@");
    console.log(arrayText[0])
    console.log(arrayText[1])
    console.log(text);

    const domain=arrayText[1].split(" ")[0];
    console.log(domain);

    await page.locator("#username").fill(domain);
    console.log( await page.locator("#username").inputValue());
})






 
 
test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
 
   await page.locator("[routerlink*='cart']").click();
   //await page.pause();
 
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
 
   await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
 
   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
 
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 