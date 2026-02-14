import{test,expect,Locator} from "@playwright/test"

test("test 1",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com")
})