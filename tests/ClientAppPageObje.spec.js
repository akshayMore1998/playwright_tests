import { expect } from '@playwright/test';
import { customTest as test } from '../utils/test-base.js'; // note the .js
import { POManager } from '../pageobjects/POmanager';
import dataSet from "../utils/placeOrderTestData.json" assert { type: "json" };


// json->string ->jo
// const dataSet=JSON.parse(require(JSON.stringify("../utils/placeOrderTestData.json")))

test.describe.configure({mode:'parallel'})

for (const data of dataSet) {

  test(`Page object impl  ${data.productName}`, async ({ page }) => {

    const poManager = new POManager(page);
    //js file- Login js, DashboardPage

    const products = page.locator(".card-body");
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


  });


}



test.only(`Page object impl `, async ({ page,testDataForOrder }) => {

  const poManager = new POManager(page);
  //js file- Login js, DashboardPage

  const products = page.locator(".card-body");
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(testDataForOrder.productName);
  await dashboardPage.navigateToCart();

  const cartPage = poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
  await cartPage.Checkout();

})

