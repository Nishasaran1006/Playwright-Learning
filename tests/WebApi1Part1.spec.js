const { test, expect, request } = require('@playwright/test');
const { ApiUtils } = require('../Utils/ApiUtils');

const loginPayload = {
    userEmail: "nishasaranpt1006@gmail.com",
    userPassword: "Password@123"
}

const orderPayload = {
    orders: [
        {
            country: "India",
            productOrderedId: "68a961719320a140fe1ca57c"
        }
    ]
}

let response;
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiutils = new ApiUtils(apiContext, loginPayload);
     response = await apiutils.createOrder(orderPayload);
     console.log("Response from before all:"+response.token);
     console.log("Create order completed via API");

});

test('Place Order', async ({ page }) => {

    console.log("Place Order test");
    // Set the token in local storage
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator('li [routerlink="/dashboard/myorders"]').click();
    await page.locator('tbody tr').first().waitFor();
    console.log("API orderId:", response.orderId);
    console.log("Reached Orders page");
    const rows =  page.locator('tbody tr');
    // const orderCount = await table.count();
    // console.log(orderCount);
    for (let i = 0; i < await rows.count(); i++) {
        const rowId = await rows.nth(i).locator('th').textContent();
        console.log("Row ID:"+rowId);
        if (rowId === orderPayload.orders[0].productOrderedId) {
       await rows.nth(i).locator("td .btn.btn-primary").click();
            break;
        }
    }

    const orderDetails = await page.locator('.col-text').textContent();
    console.log("Order details:"+orderDetails);
    expect(orderDetails.includes(response.orderId)).toBeTruthy();

    

})


   