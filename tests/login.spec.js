import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'

test('test', async ({page})=>{

    const login= new LoginPage(page)
    await login.gotoLoginPage();
    await login.login('standard_user','secret_sauce')

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');


    await page.waitForTimeout(3000)
})