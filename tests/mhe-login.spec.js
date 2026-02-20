import { test, expect } from '@playwright/test';

test('login function',async ({page})=>{
   await page.goto('https://accounts-qastg.mheducation.com/login?app=connectqastg.mheducation.com&redirectUrl=https:%2F%2Fcaasqastg.mheducation.com%2Fcaas%2Fheclr%2FlaunchConnect');

   // await page.getById('login-email').fill('coire_instructor@mheqa.com');
   // await page.getById('login-password').fill('Cc123456');

   //   await page.getByLabel('Email address').fill('coire_instructor@mheqa.com');
   //   await page.getByLabel('Password').fill('Cc123456');

    // await page.locator('[name=email]').fill('coire_instructor@mheqa.com');
    // await page.locator('[name=password]').fill('Cc123456');

   //  await page.getByRole('textbox', {name:'Email address'}).fill('coire_instructor@mheqa.com');
   //  await page.getByRole('textbox', {name:'Password'}).fill('Cc123456');

    await page.getByTestId('login-email').fill('coire_instructor@mheqa.com');
    await page.getByTestId('login-password').fill('Cc123456');
  await page.getByTestId('login-submit-btn').click();
   //  await page.locator('[data-automation-id=login-submit-btn]').click();
     
   await page.getByTestId('section-node-title').first().click();

   const assignments= page.getByTestId('assignment-card');
   await assignments.first().waitFor();
   console.log(await assignments.first().locator('h4 a').textContent());
   const count=await assignments.count();

   console.log(count);


   await page.getByTestId('assignment-bulk-actions').click();

   await page.getByRole('menuitem').first().waitFor();

   await page.getByRole('menuitem',{name:'Delete Assignments'}).click();

   const select= page.getByTestId('bulk-delete-assignments-select-all-assignments').textContent() ;
   console.log(await select);

    expect(await select).toContain(count.toString());
    
    const deletebtn=page.getByTestId('bulk-delete-assignments-offcanvas-primary-button');

    await deletebtn.click();

    const popup= page.getByText('please select the assignments');

    expect (await popup).toBeVisible();




   await page.pause();
});


