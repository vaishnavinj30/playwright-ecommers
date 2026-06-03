exports.CheckoutPage=
class CheckoutPage{

    constructor(page){
        this.page=page;
        this.firstname='#first-name'
        this.lastname='#last-name'
        this.zipcode='#postal-code'
        this.continueBtn='#continue'
        this.finish='#finish'
    }

    async enterdetails(){
        await this.page.fill(this.firstname,'vaishnavi')
        await this.page.fill(this.lastname,'jadhav')
        await this.page.fill(this.zipcode,'12345')
    }

    async completeorder(){
        await this.page.click(this.continueBtn)
        await this.page.click(this.finish)
    }
}