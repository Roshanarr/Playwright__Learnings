import{test,expect} from "@playwright/test"
test("test Css selectors",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    //with id
    //await page.locator("#small-searchterms").fill("14.1-inch Laptop")
    //with class 
    await page.locator(".search-box-text").fill("14.1-inch Laptop")
    await page.locator("[value='Search']").click()
    await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")


    
})