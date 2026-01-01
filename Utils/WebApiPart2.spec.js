const { test, expect } = require('@playwright/test')

let webContext;
test.beforeAll('Login Client app', async ({ browser }) => {
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const user = page.locator("#userEmail");
    const pass = page.locator("[type='password']");
    const login = page.locator("#login");
    await user.fill("nishasaranpt1006@gmail.com");
    await pass.fill("Password@123");
    await login.click();
    await page.waitForLoadState('networkidle')
    await browserContext.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
})

test('E2E client app demo', async () => {

    const prodName = "ADIDAS ORIGINAL";
    const email = "nishasaranpt1006@gmail.com";

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.waitForLoadState('networkidle')
    console.log(await page.locator('.card-body h5').first().textContent());

    const products = page.locator('.card-body');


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


});

test('E2E client app2', async () => {   

    const prodName = "ADIDAS ORIGINAL";
    const email = "nishasaranpt1006@gmail.com";

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.waitForLoadState('networkidle')
    console.log(await page.locator('.card-body h5').first().textContent());

    const products = page.locator('.card-body');


});
