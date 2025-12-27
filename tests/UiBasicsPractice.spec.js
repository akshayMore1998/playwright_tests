import { test, expect } from '@playwright/test';

test('UI Basic Practice test',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/#/auth/register')

    const firstName =page.locator('#firstName')
    const lastName =page.locator('#lastName')
    const userEmail =page.locator('#userEmail')
    const userMobile =page.locator('#userMobile')
    const selectDropdown=page.locator("//select[@formcontrolname='occupation']")
    const gender =page.locator("//input[@value='Male']")
    const userPassword =page.locator('#userPassword')
    const confirmPassword =page.locator('#confirmPassword')
    const checkBoxAge=page.locator("input[type='checkbox']")
    const registerBtn=page.locator("#login")
    const successMsg=page.locator(".headcolor")
    const loginBtn=page.locator("//button[normalize-space()='Login']")
    const loginMail=page.locator("//input[@id='userEmail']")
    const loginPassword=page.locator("//input[@id='userPassword']")
    const loginBtn2=page.locator("#login")


    await firstName.fill("John");
    await lastName.fill("Wick");
    await userEmail.fill("akshay2@abcd.com")
    await userMobile.fill("9876543210")
    await selectDropdown.selectOption("Student")
    await gender.check();
    await userPassword.fill("John@1234");
    await confirmPassword.fill("John@1234");
    await checkBoxAge.check();
    await registerBtn.click();
    await expect(successMsg).toHaveText("Account Created Successfully");

    await loginBtn.click();
    await loginMail.fill("akshay2@abcd.com");
    await loginPassword.fill("John@1234");
    await loginBtn2.click();

    // await page.locator("//b[normalize-space()='ZARA COAT 3']").toHaveText("ZARA COAT 3")
    // expect.soft(page.locator("//b[normalize-space()='ZARA COAT 33']")).toHaveText("ZARA COAT 33")
})