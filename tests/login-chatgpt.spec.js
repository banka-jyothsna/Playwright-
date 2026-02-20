import { test ,expect} from "@playwright/test";

test('open tricon page',async ({page})=>{
    await page.goto('https://www.triconinfotech.com/');

   // await page.locator('.hamburger').click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await page.locator('.hamburger').click();
  await page.getByRole('link', { name: 'About', exact: true }).click();
  await page.getByText('about us').click();
  await page.locator('.hamburger').click();
  await page.getByRole('link', { name: 'Get in Touch' }).click();
  await page.getByRole('link', { name: 'Linkedin-in' }).click();
  await page.pause();
   
})