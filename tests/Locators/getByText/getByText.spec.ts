import{test, expect} from "@playwright/test"
test("Verify getbyText locator",async({page})=>{
  await page.goto("https://jatin99.github.io/Playwright-demo-app/")
  await page.getByText("Name").isVisible
  await expect(  await page.getByText("Name"))
})