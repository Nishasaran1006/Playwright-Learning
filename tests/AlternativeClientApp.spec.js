const { test, expect } = require('@playwright/test')


test.only('E2E client app demo', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");


    const user = page.getByPlaceholder("email@example.com");
    const pass = page.getByPlaceholder("enter your passsword");
    const login = page.getByRole("button", { name: "Login" });
    const prodName = "ADIDAS ORIGINAL";
    const email = "nishasaranpt1006@gmail.com";
    const products = page.locator('.card-body');

    await user.fill(email);
    await pass.fill("Password@123");
    await login.click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body').filter({ hasText: prodName }).getByRole('button', { name: ' Add To Cart ' }).click();
    await page.locator('li').getByRole('button', { name: 'Cart' }).click();
    await page.locator('div li').first().waitFor();
    expect(await page.getByText('ADIDAS ORIGINAL').isVisible()).toBeTruthy();
    await page.getByRole('button', { name: 'Checkout' }).click();
    //Payment
    await page.getByPlaceholder('Select Country').pressSequentially('Ind');
    await page.getByRole("button", {name: "India"}).nth(1).click();
    await page.getByText('PLACE ORDER').click();
   await expect(page.getByText('Thankyou for the order.')).toBeVisible();
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);
    await page.getByRole('button', { name: 'ORDERS' }).click();
    await page.locator('tbody tr').first().waitFor();
    console.log("Reached Orders page");
await page.locator('tbody tr').filter({ hasText: orderId }).getByRole('button', { name: 'View' }).click();
    // expect(orderId.include's(orderDetails)).toBeTruthy();


  const orderDetails = await page.locator('div .col-text').textContent();
expect(orderDetails).toContain(orderId);
}


)