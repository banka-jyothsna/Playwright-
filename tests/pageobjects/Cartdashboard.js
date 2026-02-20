class Cartdashboard{
    constructor(page){
        this.page=page;
        this.cartelem= page.locator('div li');
        this.checkout= page.locator('button[type=button]')
    }
    checkifpresent(productname){
        const bool=this.page.locator(`[h3:has-text="${productname}"]`);
        return bool;
    }
    navigatetocheckout(){
        this.checkout.last().click();
    }
}
export default Cartdashboard;