import{Page, Locator} from '@playwright/test'
import{BasePage} from './BasePage'

export class CartPage extends BasePage{

    readonly shoppingCart : Locator;
    readonly remove :Locator;
    readonly Qty: Locator;
    readonly updateShoppingcart: Locator;
    readonly continueShoppingCart: Locator;
    readonly discountcode:Locator;
    readonly applycoupon: Locator;
    readonly country: Locator;
    readonly state:Locator;
    readonly zipcode: Locator;
    readonly estimateShipping: Locator;
    readonly iagreecheckbox:Locator;
    readonly checkout:Locator;
    }

    constructor(page:Page){
super(page);
this.shoppingcart = page.getByRole('link', {name: 'Shopping cart'}
this.remove = page.getByRole('checkbox', {name: 'removefromcart'})
this.Qty = page.getByRole()
    }