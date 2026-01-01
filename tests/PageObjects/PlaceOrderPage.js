const { expect } = require('@playwright/test');

class PlaceOrderPage {
    constructor(page) {
        this.page = page;
        this.selectCountry = page.locator("[placeholder*='Select Country']")
        this.countryDropdown = page.locator('.ta-results');
        this.orderEmail = page.locator('.user__name label')
        this.placeOrderBtn = page.locator("a:has-text('Place Order')");
        this.orderText = page.locator(".hero-primary");
        this.orderId = page.locator('.em-spacer-1 .ng-star-inserted')
        this.myOrderBtn = page.locator('li [routerlink="/dashboard/myorders"]')
        this.OrderRowTable = page.locator('tbody tr')
    }


    async selectCountryForOrder(country) {
        await this.selectCountry.pressSequentially('Ind', { delay: 100 });
        await this.countryDropdown.waitFor();
        const options = await this.countryDropdown.locator('button').count();
        for (let i = 0; i < options; i++) {
            if (await this.countryDropdown.locator('button').nth(i).textContent() === country) {
                await this.countryDropdown.locator('button').nth(i).click();
                break;
            }
        }
    }

    async verifyEmailInOrder(username) {
        expect(this.orderEmail).toHaveText(username);
    }

    async placeOrderAndVerifyOrderText() {
        await this.placeOrderBtn.click();
        await expect(this.orderText).toHaveText(" Thankyou for the order. ");

    }

    async getOrderId() {
        const orderNumber = await this.orderId.textContent();
        console.log(orderNumber);
        return orderNumber;
    }

    async goToMyOrders() {
        await this.myOrderBtn.click();
        await this.OrderRowTable.first().waitFor();
    }
}


module.exports = { PlaceOrderPage }