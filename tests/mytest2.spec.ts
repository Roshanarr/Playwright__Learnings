import{test,expect} from '@playwright/test'
test("verify page url",async({page})=>{
    await page.goto("https://automationpractice.techwithjatin.com/")
   let url= await page.url()
   console.log(url)

   await expect(page).toHaveURL("https://automationpractice.techwithjatin.com/")

})