import{test, expect} from "@playwright/test"
test("Verify getbyRole locator",async({page})=>{
  await page.goto("https://rahulshettyacademy.com/angularpractice/")
  //getbyRole
  //click
   console.log(await page.getByRole("button", { name: "Submit" }).count())
  await page.getByRole("button",{name:"Submit"}).click()
  await expect (page.getByRole("button",{name:"Submit"})).toBeVisible()
})