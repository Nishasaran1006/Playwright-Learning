class LoginPage {

    constructor(page){
        this.page = page;
        this.user = page.locator("#userEmail");
        this.pass = page.locator("[type='password']");
        this.login = page.locator("#login");
    }

    async goto(){
        await this.page.goto("https://rahulshettyacademy.com/client", { timeout: 60000 });
        await this.page.waitForLoadState('domcontentloaded');
    }

    async loginToApp(email, password){
        await this.user.fill(email);
        await this.pass.fill(password);
        await this.login.click();
        await this.page.waitForLoadState('networkidle');

    }
}

module.exports = { LoginPage }   