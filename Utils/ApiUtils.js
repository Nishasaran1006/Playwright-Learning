const { get } = require("http");

class ApiUtils {

    // Initialize with Playwright page object   
    constructor(apiContext,loginPayload ) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;

    }

    
   async getToken() {

            const loginResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
                data: this.loginPayload
            })
            const loginJsonResponse = await loginResponse.json();
            const token = loginJsonResponse.token;
            console.log(token);
            return token;

    }

    async createOrder(orderPayload) {

        let response={};
        response.token= await this.getToken();
        console.log("Token inside create order:"+response.token);
        
        const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {    
    // Now navigate to the pages
        data: orderPayload,
        headers: {
            'Authorization': response.token,
            'Content-Type': 'application/json'
        }
    }
    );
    console.log('Order response status:', orderResponse.status);
    const orderJsonResponse = await orderResponse.json();
    console.log('Order response body:', orderJsonResponse);
    const orderId = orderJsonResponse[0]?.productOrderedId || orderJsonResponse.orders?.[0]?.productOrderedId || orderJsonResponse.orders?.[0] || orderJsonResponse.orderId || 'unknown';
    response.orderId= orderId;
    return response;
}
}

module.exports = { ApiUtils };  