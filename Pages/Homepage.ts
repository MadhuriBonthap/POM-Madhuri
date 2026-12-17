import {Page,Locator} from '@playwright/test'
import{BasePage} from'./BasePage'


export class HomePage extends BasePage{

readonly loginLink : Locator;
readonly registerLink : Locator;
readonly shoppingCartLink: Locator;
readonly searchBox:Locator;
readonly searchButton:Locator;

constructor(page:Page){
    super(page);
    this.loginLink = page.getByRole('link', {name:'Log in'});
    this.registerLink=page.getByRole('link',{name:'Register'})
    this.shoppingCartLink=page.getByRole("link", { name: "Shopping cart (0)" });
    this.searchBox = page.locator('#small-searchterms')
    this.searchButton= page.getByRole('link',{name: 'Search'})
}
async navigateToHomePage(){
    await this.navigate('/')
}
    async clickLogin(){
        await this.clickElement(this.loginLink)
    }
    async clickRegister(){
        await this.clickElement(this.registerLink)
    }
    async openShoppingCart(){
        await this.clickElement(this.shoppingCartLink)
    }
async searchProduct(productName:string){
    await this.enterText(this.searchBox, productName);
    await this.clickElement(this.searchButton);
}
}