const {test, expect} =  require('@playwright/test');
const { constants } = require('buffer');
//import {test} from "@playwright/test"
test('First playwright test', async ({browser})=> {
    // to open fresh browesr context and fresh page
    const context = await browser.newContext() // creates fresh window
    const page = await context.newPage() // open new page
    await page.goto('https://www.falabella.com/falabella-cl')
    console.log(await page.title()) // to pen this url

})

//skeleton of the playwright test


// Or this below code

test.only('page playwright tesa' , async({page})=> { 
     await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); // to reduce browse creatng we can directly use page variable which is avialable in playwright
      console.log(await page.title())
    // css locators.
    await page.locator('#username').fill('rahulshetty')
    await page.locator('#password').fill('123456')
    await page.locator('#signInBtn').click()
    const errorMsg =  await page.locator("[style*='block']").textContent() // alltextContets
    console.log(errorMsg)
    await expect(errorMsg).toContain('Incorrect')

    // to wait unitll the all network calls are done
    await page.waitForLoadState('networkidle');



});