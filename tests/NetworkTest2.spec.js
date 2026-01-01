const { test, expect, request } = require('@playwright/test');


test('Security test intercept', async ({ page }) => {
    console.log("Place Order test");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const user = page.locator("#userEmail");
    const pass = page.locator("[type='password']");
    const login = page.locator("#login");
    await user.fill("nishasaranpt1006@gmail.com");
    await pass.fill("Password@123");
    await login.click();
    await page.waitForLoadState('networkidle')

    await page.locator('li [routerlink="/dashboard/myorders"]').click();
    await page.locator('tbody tr').first().waitFor();
    console.log("Reached Orders page");

    // Request Route interception
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6949cb8c32ed86587146bb38' })
    );
    await page.locator('button:has-text("View")').first().click();
    await expect(page.locator('.blink_me').first()).toHaveText('You are not authorize to view this order');


});