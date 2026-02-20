import { test, expect } from '@playwright/test';
test('hide function',async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect( await page.getByPlaceholder('Hide/Show Example')).toBeVisible();
    await page.screenshot({path:'hidebox.png'});
    await page.locator('#hide-textbox').click();
    await page.screenshot({path:'hidebox1.png'});
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();

    await page.locator('#confirmbtn').click();
    page.on('dialog',dialog=>{
        dialog.accept();
    });
    await page.locator('#mousehover').hover();

    const frameloc=page.frameLocator('iframe#courses-iframe');
    frameloc.locator('a[href*=all-access-subscription]:visible').nth(1).click();

   await page.pause();
});