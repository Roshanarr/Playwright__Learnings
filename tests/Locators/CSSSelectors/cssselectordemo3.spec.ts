import{test,expect} from "@playwright/test"
test("test Css selectors",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("#username").fill("rahulshettyacademy")
    await page.locator("[type='password']").fill("Learning@830$3mK2")
    await page.locator("#signInBtn").click()
    let element1 =await page.locator(".card-body a").nth(0).textContent()
    console.log(element1)
   
})