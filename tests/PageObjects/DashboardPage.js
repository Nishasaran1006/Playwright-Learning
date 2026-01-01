class DashboardPage {
    constructor(page) {
        this.page = page;
        this.productsText = page.locator('.card-body h5');
        this.products = page.locator('.card-body');
        this.cartBtn = page.locator("[routerlink*=cart]")
        this.checkoutBtn = page.locator("button:has-text('Checkout')")

    }


    async selectProduct(prodName) {
        const title = await this.productsText.allTextContents();
        const count = await this.products.count();

        for (let i = 0; i < count; ++i) {

            if (await this.products.nth(i).locator('b').textContent() === prodName) {
                const addToCartBtn = this.products.nth(i).locator("text= Add To Cart");
                await addToCartBtn.waitFor();
                await addToCartBtn.click();
                break;
            }
        }
    }

    async goToCartAndCheckout(pr) {
        await this.cartBtn.click();
        await this.page.locator('div li').first().waitFor();
        await this.checkoutBtn.click();

    }

  



    
    }

module.exports = { DashboardPage }