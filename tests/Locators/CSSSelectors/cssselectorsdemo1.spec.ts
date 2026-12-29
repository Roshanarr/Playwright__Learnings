import{test,expect} from "@playwright/test"
test("test Css selectors",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator("#username").fill("rahulshetty")
    await page.locator("[type='password']").fill("learning")
    await page.locator("#signInBtn").click()
    let textcontent=await page.locator("[style*='block']").textContent()
    console.log(textcontent)
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.")
    
})