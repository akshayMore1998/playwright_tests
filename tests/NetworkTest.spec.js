import { test, expect, request } from '@playwright/test';
import { APIUtils } from '../utils/APIUtils'
const loginPayLoad = {userEmail:"anishka@gmail.cm",userPassword:"Iamking@000"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"68a961459320a140fe1ca57a"}]};
const fakePayloadOrders={data:[],message:"No Orders"}
 
let response;
test.beforeAll( async()=>
{
   const apiContext = await request.newContext();
   const apiUtils = new APIUtils(apiContext,loginPayLoad);
   response =  await apiUtils.createOrder(orderPayLoad);
 
})
 
 
//create order is success
test('@API Place the order', async ({page})=>
{ 
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, response.token );
await page.goto("https://rahulshettyacademy.com/client");

await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async  route=>{

        const response=await page.request.fetch(route.request())
        let body=JSON.stringify(fakePayloadOrders)
        route.fulfill(
            {
                response,
                body,
            }
        )
        //intercepting the resposne 
        // api-response ->hijack fake respnse send to brwser  -> render data on browser 
    }
)





 await page.locator("button[routerlink*='myorders']").click();

 await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/694bae61c941646b7a61774f")


const text=await page.locator('.mt-4').textContent()
console.log(text)
 
 
});
 
