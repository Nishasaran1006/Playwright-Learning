const { expect } = require('@playwright/test');

class OrdersPage {
    constructor(page) {
        this.page = page;
        this.orderRowTable = page.locator('tbody tr');
        this.orderIdColumn = this.orderRowTable.locator('th');
        this.viewDetailsBtn = this.orderRowTable.locator('button:has-text("View")');
        this.orderDetailsText = page.locator('div .col-text');
    }

    async viewOrderDetails(orderId) {
        const orderCount = await this.orderRowTable.count();
        for (let i = 0; i < orderCount; i++) {
            const rowId = await this.orderIdColumn.nth(i).textContent();
            if (orderId.includes(rowId)) {
                await this.viewDetailsBtn.nth(i).click();
                break;
            }
        }
    }

    async verifyOrderDetails(orderId) {
        const orderDetails = await this.orderDetailsText.textContent();
        expect(orderId.includes(orderDetails)).toBeTruthy();
    }
}

module.exports = { OrdersPage }