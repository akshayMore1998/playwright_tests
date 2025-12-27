import { test, expect } from '@playwright/test';

test('client app practice end to end demo',async({page})=>{


    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click();

    const products=page.locator(".inventory_item");
    const productName="Sauce Labs Bolt T-Shirt";
    const count=await products.count();

    for(let i=0;i<count;i++){
        if(await products.nth(i).locator(".inventory_item_name").textContent()===productName){
            await products.nth(i).locator("text='Add to cart'").click();
        }
    }

    await page.locator("#shopping_cart_container").click();


    await page.locator(".cart_list .cart_item").first().waitFor();

    await page.locator("div:has-text='Sauce Labs Bolt T-Shirt'")
    
})