import{test, expect} from "@playwright/test"
test("Verify getbyLabel locator",async({page})=>{
  await page.goto("https://rahulshettyacademy.com/angularpractice/")
  await page.getByPlaceholder("Password").fill("abc")
})