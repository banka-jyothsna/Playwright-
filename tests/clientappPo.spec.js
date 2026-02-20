import { test, expect } from '@playwright/test';
import POManager from './pageobjects/POManager';
import testdata from './pageobjects/testdata';
const dataset=JSON.parse(JSON.stringify(testdata));
import { test as base } from './pageobjects/test-base';

test.only('login test',async ({page})=>{
   //const email='jyothsna123@gmail.com';
   //const password='Jyothsna@123';
   const poManager=new POManager(page);
    const loginpage=poManager.getLoginpage();
    await loginpage.goTo();
    await loginpage.validlogin(dataset.username,dataset.password);

    await expect(page).toHaveURL(/dashboard/);
   const dashboard=poManager.getDashboard();
   await dashboard.searchproduct('iphone 13 pro');
   await dashboard.navigatetocart();
   
   const cartdashboard =poManager.getCartdashboard();
   const bool=await cartdashboard.checkifpresent('iphone 13 pro');
   expect(bool).toBeTruthy();
   cartdashboard.navigatetocheckout();

  const checkout=poManager.getCheckoutpage();
  //await checkout.tohavetext('jyothsna123@gmail.com');
  await checkout.enterdetails();
 
 
  //await page.pause();
   expect(page.locator('h1:has-text("Thankyou for the order.")')).toBeTruthy();
   
   const orderid=await page.locator('.em-spacer-1 .ng-star-inserted').nth(0).textContent();

    await page.locator('button[routerlink*=orders]').click();

    const orders=page.locator('tr[class*=inserted]');

    const cnt=await orders.count();
  
    for(let i=0;i<cnt;i++){
      const order=await orders.locator('th').nth(i).textContent();
      if(orderid===order){
        await order.locator('button').nth(0).click();
        break;
    }
}
expect(page.locator('.email-title')).toHaveText(' order summary ');

     await page.pause();
});

base('async login test with test base',async ({page,testdataorder})=>{
    const poManager=new POManager(page);
    const loginpage=poManager.getLoginpage();
    await loginpage.goTo();
    await loginpage.validlogin(testdataorder.username,testdataorder.password);

    await expect(page).toHaveURL(/dashboard/);
   const dashboard=poManager.getDashboard();
   await dashboard.searchproduct('iphone 13 pro');
   await dashboard.navigatetocart();

});
