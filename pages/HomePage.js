exports.HomePage =
class HomePage{

    constructor(page){

        this.page=page;
        this.addToCartBtn = '.inventory_item button';
        this.cardIcon ='.shopping_cart_link';
    }

    async addproductToCart(){
       await this.page.click(this.addToCartBtn)
    }

    async goToCart(){
       await this.page.click( this.cardIcon)
    }
}