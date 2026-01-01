const { test, expect } = require('@playwright/test')

test('Playwright test practice', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const user = page.locator("#userEmail");
    const pass = page.locator("[type='password']");
    const login = page.locator("#login");
    await user.fill("nishasaranpt1006@gmail.com");
    await pass.fill("Password@123");
    await login.click();
    await page.waitForLoadState('networkidle')
    //console.log(await page.locator('.card-body h5').first().textContent());
    console.log(await page.locator('.card-body h5').allTextContents());


})

test.only('E2E client app demo', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const user = page.locator("#userEmail");
    const pass = page.locator("[type='password']");
    const login = page.locator("#login");
    const prodName = "ADIDAS ORIGINAL";
    const email = "nishasaranpt1006@gmail.com";
    const products = page.locator('.card-body');

    await user.fill(email);
    await pass.fill("Password@123");
    await login.click();
    await page.waitForLoadState('networkidle')
    const count = await products.count();

    for (let i = 0; i < count; ++i) {

        if (await products.nth(i).locator('b').textContent() === prodName) {
            const addToCartBtn = products.nth(i).locator("text= Add To Cart");
            await addToCartBtn.waitFor();
            await addToCartBtn.click();
            break;
        }
    }

    await page.locator("[routerlink*=cart]").click();
    await page.locator('div li').first().waitFor();
    const visibleCheck = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    await expect(visibleCheck).toBeTruthy();

    await page.locator("button:has-text('Checkout')").click();


    await page.locator("[placeholder*='Select Country']").pressSequentially('Ind', { delay: 100 });
    const Dropdown = page.locator('.ta-results');
    await Dropdown.waitFor();
    const options = await Dropdown.locator('button').count();
    for (let i = 0; i < options; i++) {
        if (await Dropdown.locator('button').nth(i).textContent() === ' India') {
            await Dropdown.locator('button').nth(i).click();
            break;
        }
    }

    const orderemail = page.locator('.user__name label')
    expect(orderemail).toHaveText(email);
    await page.locator("a:has-text('Place Order')").click();
    const ordertext = page.locator(".hero-primary");
    await expect(ordertext).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);
    await page.locator('li [routerlink="/dashboard/myorders"]').click();
    await page.locator('tbody tr').first().waitFor();
    console.log("Reached Orders page");
    const table = await page.locator('tbody tr');
    const orderCount = await table.count();
    console.log(orderCount);
    for (let i = 0; i < orderCount; i++) {
        const rowId = await table.nth(i).locator('th').textContent();
        if (orderId.includes(rowId)) {
            await table.nth(i).locator('td .btn.btn-primary').click();
            break;

        }
        const orderDetails = await page.locator('div .col-text').textContent();
        expect(orderId.includes(orderDetails)).toBeTruthy();



    }


}


)