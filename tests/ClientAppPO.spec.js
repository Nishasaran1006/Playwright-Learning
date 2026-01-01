const { test, expect } = require('@playwright/test')
const { POManager } = require('./PageObjects/POManager');
const dataset =JSON.parse(JSON.stringify(require('../Utils/placeOrderTestData.json')));

for(const data of dataset) {
test.only(`E2E client app demo for ${data.prodName}`, async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goto();
    await loginPage.loginToApp(data.username, data.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.selectProduct(data.prodName);
    await dashboardPage.goToCartAndCheckout();
    const placeOrderPage = poManager.getPlaceOrderPage();
    await placeOrderPage.selectCountryForOrder(data.country);
    await placeOrderPage.verifyEmailInOrder(data.username);
    await placeOrderPage.placeOrderAndVerifyOrderText();
    const orderId = await placeOrderPage.getOrderId();
    await placeOrderPage.goToMyOrders();
    const ordersPage = poManager.getOrdersPage();
    await ordersPage.viewOrderDetails(orderId);
    await ordersPage.verifyOrderDetails(orderId);

}); 
}
