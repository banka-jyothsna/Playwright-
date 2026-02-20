class Dashboard{
    constructor(page){
        this.page=page;
        this.products= page.locator('.card-body');
        this.productstext= page.locator('.card-body b');
        this.cart= page.locator('[routerlink*=cart]');
    }
    async searchproduct(productname){
     const titles=await this.productstext.allTextContents();
     console.log(titles);
     const count=await this.products.count();
     for(let i=0;i<count;i++){
        const elem=await this.products.nth(i).locator('b').textContent();
         console.log(elem);
       if(productname===elem){
        // to add product to cart
        await this.products.nth(i).locator('text=Add To Cart').click();
        break;
    }
    }
   }
   async navigatetocart(){
      await this.cart.click();
   }
}
export default Dashboard;