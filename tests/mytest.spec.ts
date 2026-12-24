import {test, expect} from '@playwright/test'
//syntax
/*
test("Title",()=>{

})
*/

test("Verify page title",async ({page})=>{

    //go to method will open the Url on the particular page
    await page.goto("https://automationpractice.techwithjatin.com/")
    let title:String=await page.title()
    console.log(title)
    await expect(page).toHaveTitle("Automation Practice")
})