import{test, expect} from '@playwright/test'
test("Verify title of web shop",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/")
  let title4=await page.title()
  console.log(title4)
 await expect(page).toHaveTitle("Demo Web Shop")
})