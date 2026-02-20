const {test,expect}=require('@playwright/test');

// test('second funct', async ({ page }) => {
//   await page.goto('https://playwright.dev/');


// await page.getByRole('button', { name: 'Search (Ctrl+K)' }).click();

//  const searchBox = page.getByRole('searchbox', { name: 'Search' });
//   await expect(searchBox).toBeVisible();

//  await searchBox.fill('locators');
//   await searchBox.press('Enter');

 
// });


test('third funct', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  await page.locator('#userEmail').fill('jyothsna123@gmail.com');
  await page.locator('#userPassword').fill('Jyothsna@123');

  await page.getByRole('button', { name: 'Login' }).click();

   await expect(page).toHaveURL(/dashboard/);

   const cards=await page.locator('.card-body').nth(1).textContent();
   console.log(await page.locator('.card-body').first().textContent());

   await page.waitForLoadState('networkidle');
   await page.locator('.card-body b').first().waitFor();
   const allcards=await page.locator('.card-body b').allTextContents();

   console.log(allcards);
   console.log(cards);
});

test('drop down functionality', async ({ page }) => {
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await page.locator('#username').fill('jyothsna123@gmail.com');
   await page.locator('#password').fill('Jyothsna@123');
   const dropdown=page.locator('select.form-control');
     await dropdown.selectOption('stud');
   const option=page.locator('.radiotextsty');
   await option.click();
 

   const blink=page.locator("[href*='documents-request']");
   await expect(blink).toHaveAttribute('class','blinkingText');

   
   const checkbox= page.locator('input#terms');
  await checkbox.click();  await expect(checkbox).toBeChecked();
  
  await page.locator('#signInBtn').click();

   await page.pause();

});



