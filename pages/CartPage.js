exports.CartPage=
class CartPage{

    constructor(page){
        this.page=page;
        this.checkoutBtn='#checkout'
    }

    async clickcheckout(){
        await this.page.click(this.checkoutBtn);
    }
}