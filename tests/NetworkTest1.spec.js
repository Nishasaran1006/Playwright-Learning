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

const fakePayload = {
    data: [],
    message: "No Orders"
};

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiutils = new ApiUtils(apiContext, loginPayload);
     response = await apiutils.createOrder(orderPayload);
    console.log("Response from before all:" + response.token);
    console.log("Create order completed via API");
});

test('Place Order', async ({ page }) => {
    console.log("Place Order test");
    
    // Set the token in local storage
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client");
    
    // Route interception
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', 
        async route => {
            // Get the original response (optional, if you want to modify it)
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayload); 
            // Fulfill with fake payload
            await route.fulfill({
                response,
                body
            });
        }
    );

    
    await page.locator('li [routerlink="/dashboard/myorders"]').click();
    await page.waitForLoadState('networkidle');
    console.log("Reached Orders page with intercepted route");
    expect(await page.locator('.mt-4').textContent()).toContain("You have No Orders to show at this time. Please Visit Back Us");
});