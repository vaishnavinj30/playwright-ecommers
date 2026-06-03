import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/loginpage'
import { HomePage } from '../pages/HomePage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'

test('checkouttest' , async({page})=>{
    const login=new LoginPage(page)
    await login.gotoLoginPage();
    await login.login('standard_user','secret_sauce');

    await expect(page).toHaveURL(/inventory/);

    const home = new HomePage(page)
    await home.addproductToCart();

    await home.goToCart();

    const cart= new CartPage(page)
    await cart.clickcheckout();

    const checkout= new CheckoutPage(page)
    await checkout.enterdetails()

    await checkout.completeorder()

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    await page.waitForTimeout(3000);
})