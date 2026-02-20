class Checkoutpage{
    constructor(page){

        this.page=page;
        this.country=page.locator('input[placeholder*=Country]');
        this.dropdown=page.locator('.ta-results');
       this.email=page.locator('.user__name [type=text]').first();
       this.code=page.locator('input[type=text]').nth(1);
       this.name=page.locator('input[type=text]').nth(2);
       this.submit=page.locator('a[class*=submit]');
}

async tohavetext(expectedtext){
   await expect(this.email).toHaveText(expectedtext);
}


async enterdetails(){
  await this.country.pressSequentially('indi');
  await this.dropdown.waitFor();
  const dcount=await this.dropdown.locator('button').count();

    for(let i=0;i<dcount;i++){
         const text=await this.dropdown.locator('button').nth(i).textContent();
          if(text===' India'){
            await this.dropdown.locator('button').nth(i).click();
           // const coun=await dropdown.locator('button').nth(i).textContent();
          //  console.log(coun);
            break;
          }
    }
   this.code.fill('567');
   this.name.fill('jyothsna');
   this.submit.click(); 
}
}

export default Checkoutpage;