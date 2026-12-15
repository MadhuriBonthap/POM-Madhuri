import { Page, Locator } from '@playwright/test';
import{BasePage} from'../Pages/BasePage'; 

export class LoginPage extends BasePage{

readonly emailInput: Locator;
readonly passwordInput: Locator;
readonly loginButton: Locator;
readonly logoutButton:Locator;

constructor(page:Page){
    super(page);
this.emailInput= page.getByRole('textbox',{name:'Email'});
this.passwordInput=page.getByRole('textbox',{name:'Password'});
this.loginButton=page.getByRole('button',{name:'Log in'});
this.logoutButton=page.getByRole('link', {name: 'Log out'})
}
async navigateToLoginPage(){
    await this.navigate("/login");
}
async clickLogin(){
    await this.clickElement(this.loginButton);
}
async login(email:string, password:string){
    await this.enterText(this.emailInput,email);
    await this.enterText(this.passwordInput,password);
    await this.clickLogin();

}
async Logout(){
    await this.clickElement(this.logoutButton);
}
}