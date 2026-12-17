import{Page, Locator} from '@playwright/test'
import{BasePage} from './BasePage'

export class CartPage extends BasePage{

    readonly shoppingcart : Locator;
    readonly selectBook :Locator;
    readonly Qty: Locator;
    readonly updateShoppingcart: Locator;
    readonly continueShopping: Locator;
    readonly discountcode:Locator;
    readonly applycoupon: Locator;
    readonly error: Locator;
    readonly country: Locator;
    readonly state:Locator;
    readonly zipcode: Locator;
    readonly estimateShipping: Locator;
    readonly iagreecheckbox:Locator;
    readonly checkout:Locator;
    

    constructor(page:Page){
super(page);
this.shoppingcart = page.getByRole('link', {name: 'Shopping cart'});
this.selectBook =  page.getByRole('row', { name: 'Picture of Fiction Fiction 24.00 5' })
this.Qty = page.locator('qty-input valid').nth(2);
this.updateShoppingcart = page.getByRole('button', {name:'Update shopping cart'})
this.continueShopping = page.getByRole('button', {name: 'Continue shopping'})
this.discountcode = page.getByRole('textbox', {name:'discountcouponcode'})
this.applycoupon = page.getByRole('button', {name: 'Apply coupon'})
this.error = page.locator('.message');
this.country = page.getByLabel('Country:')
this.state = page.getByLabel('State / province:')//.selectOption('15');
this.zipcode = page.getByRole('textbox', { name: 'Zip / postal code:' })//.click();
this.estimateShipping = page.getByRole('button', { name: 'Estimate shipping' });
this.iagreecheckbox = page.getByText('I agree with the terms of');
this.checkout = page.getByRole('button', { name: 'Checkout' });
}
async navigateToCartpage(){
    await this.navigate("https://demowebshop.tricentis.com/cart");
}
async Selectshoppingcart(){
await this.clickElement(this.shoppingcart);
}

async SelectBook() {
  await this.clickElement(this.selectBook);
}

async setQuantity(quantity: string) {
  await this.enterText(this.Qty,quantity);
}

async updateShoppingCart() {
  await this.clickElement(this.updateShoppingcart);
}

async ContinueShopping() {
  await this.clickElement(this.continueShopping);
}

async applyDiscountCode(code: string) {
  await this.enterText(this.discountcode,code);
  await this.clickElement(this.applycoupon);
}
async Validatemssg(){
  const errorText = this.error;
  console.log(errorText);
}
async setShippingAddress(country: string, state: string, zipCode: string) {
  await this.country.selectOption({ label: country });
  await this.state.selectOption({ label: state });
  await this.zipcode.fill(zipCode);
}

async EstimateShipping() {
  await this.clickElement(this.estimateShipping);
}

async agreeToTermsAndCheckout() {
  await this.iagreecheckbox.check();
  await this.clickElement(this.checkout);
}


}