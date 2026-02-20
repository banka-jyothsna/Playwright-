

test('calender func',async ({page})=>{
   
const url='https://rahulshettyacademy.com/seleniumPractise/#/offers';
await page.goto(url);

const datepicker=page.locator('.react-date-picker__inputGroup ');
await datepicker.click();

await page.locator('.react-calendar__navigation_label_labelText').click();
await page.locator('.react-calendar__navigation_label_labelText').click();
await page.getByText('2022').click();
await page.getByText('March').click();
await page.getByRole('button',{name:'15'}).click();






});