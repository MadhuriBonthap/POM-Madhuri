import { CartPage } from '../Pages/CartPage';
import { BasePage } from '../Pages/BasePage';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { RegisterPage} from '../Pages/RegisterPage';
import {userData } from '../data/userData';
import { testDataGenerator } from '../Utils/testDataGenerator';
import {test, expect} from '../fixtures/testFixtures';

test.describe('Shopping cart', () => {

     test.beforeAll(async()=>{
            console.log("starting the Demo web shop test suit");
        })
    
    
        test.beforeEach(async({homePage,cartPage})=>{
            console.log("navigate to homepage");
            await homePage.navigateToHomePage();
            await homePage.navigateToCartpage();
        })
    
  test('opens the cart and shows the Fiction book', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.navigateToCartpage();

    await expect(page).toHaveURL(/\/cart/);4 
    await expect(cartPage.selectBook).toBeVisible();
    await expect(cartPage.updateShoppingcart).toBeVisible();
    await expect(cartPage.continueShopping).toBeVisible();
  });

  test('updates the quantity of the Fiction book', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.navigateToCartpage();

    await expect(cartPage.selectBook).toBeVisible();

    await cartPage.setQuantity('2');
    await cartPage.updateShoppingCart();

    await expect(cartPage.Qty).toHaveValue('2');
  });

  test('applies a discount code', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.navigateToCartpage();
    await cartPage.applyDiscountCode('8927582')

await expect(cartPage.error).toHaveText("The coupon code you entered couldn't be applied to your order")
    // Add an assertion for the success or error message shown by the site.
  });

test.afterEach(async=>{
  console.log("Test execution done")
})

test.afterAll(async=>{
  console.log("All tests ended")
})


});