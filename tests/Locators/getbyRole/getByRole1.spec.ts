import{test, expect} from "@playwright/test"
test("Verify getbyRole locator",async({page})=>{
  await page.goto("https://jatin99.github.io/Playwright-demo-app/")
   console.log(await page.getByRole("button",{name:"Login"}).count())
      await page.getByRole("button",{name:"Login"}).click()
      await expect (page.getByRole("button",{name:"Login"})).toBeVisible()
})