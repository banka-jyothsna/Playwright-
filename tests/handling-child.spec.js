import {test,expect} from '@playwright/test';

test('handling child',async ({page})=>{

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

 
 const doclink= await page.getByRole('link', { name: 'Free Access to InterviewQues/' });

 const [newpage]=await Promise.all([
   page.waitForEvent('popup'),
   doclink.click(),
 ]);
  const mail=await newpage.getByRole('link', { name: 'mentor@rahulshettyacademy.com' }).textContent();
  
  await page.locator('#username').fill(mail);

  console.log(mail);
  await page.pause();
});