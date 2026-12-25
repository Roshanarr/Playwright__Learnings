import{test, expect} from "@playwright/test"
test("Verify getbyLabel locator",async({page})=>{
  await page.goto("https://rahulshettyacademy.com/angularpractice/")
  //console.log(await page.locator('input[type="email"]').count())
  await page.getByLabel("Email").isVisible()
  //await expect(emailfield).toBeVisible()
  

})