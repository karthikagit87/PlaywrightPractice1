import{test,expect,Locator} from "@playwright/test"

test("test 1",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
    const logo:Locator=page.locator('//img[@alt="Tricentis Demo Web Shop"]')
    await expect(logo).toBeVisible()
})
test("test 2 xpath",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    const categoryComp:Locator=page.locator('//a[@href="/computers"]')
     await categoryComp.click()
})
