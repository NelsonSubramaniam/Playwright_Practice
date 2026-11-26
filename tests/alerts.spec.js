import { test,expect } from "@playwright/test";
test("Alerts", async ({ page }) => {
  await page.goto('https://demoqa.com/alerts');

  //alert
  // page.on("dialog",async dialog =>{
  //   console.log(dialog.message());
  //   await page.waitForTimeout(3000);
  //   await dialog.accept();
  // })
  //  await page.locator("#alertButton").click();


  //confirm alert
  // page.on("dialog", async dialog => {
  //   console.log(dialog.message());
  //   await page.waitForTimeout(3000);
  //   // await dialog.accept();
  //   await dialog.dismiss();
  // })
  // await page.locator("#confirmButton").click();
  // await page.waitForTimeout(3000);


  //prompt alert
  page.on("dialog", async dialog => {
    console.log(dialog.message());
    await page.waitForTimeout(3000);
    await dialog.accept("Nandhini");
    
  })
  await page.locator("#promtButton").click();
  const message = page.getByText('You entered ');
  await expect(message).toBeVisible();

  console.log(await message.textContent());
  await page.waitForTimeout(3000);

})