import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/Loginpage'
import { HomePage } from '../pages/HomePage'

test( 'AddToCartProduct', async ({page}) => {

    const login= new LoginPage(page)
    await login.gotoLoginPage();
    await login.login('standard_user','secret_sauce')

    await expect(page).toHaveURL(/inventory/);

    const home= new HomePage(page)
    await home.addproductToCart();

    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

    await page.waitForTimeout(3000)

})