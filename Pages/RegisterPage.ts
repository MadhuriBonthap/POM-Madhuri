import {Page, Locator} from '@playwright/test';
import {BasePage} from './BasePage';
import {userData } from '../data/userData';

export class RegisterPage extends BasePage{

readonly gendermale: Locator;
readonly genderfemale: Locator;
readonly firstname: Locator;
readonly lastname: Locator;
readonly email: Locator;
readonly password: Locator;
readonly confirmpwd: Locator;
readonly registerButton: Locator;
readonly verifyRegister:Locator;
readonly continueButton:Locator;


constructor(page:Page){
super(page);
this.gendermale = page.getByRole('radio', {name: 'Male', exact:true});
this.genderfemale = page.getByRole('radio', {name:'Female', exact:true});
this.firstname = page.getByRole('textbox', {name:'First name:'});
this.lastname = page.getByRole('textbox', {name: 'Last name:'});
this.email = page.getByRole('textbox', {name: 'Email:'})
this.password = page.getByRole('textbox', {name: 'Password:', exact: true})
this.confirmpwd = page.getByRole('textbox', {name: 'Confirm password:'})
this.registerButton =page.getByRole('button', {name:'Register'})
this.verifyRegister = page.getByText('Your registration completed');
this.continueButton = page.getByRole('button', {name:'Continue'})
}
async navigateToregisterPage(){
    await this.navigate('https://demowebshop.tricentis.com/register');
}
async clickRegisterButton(){
    await this.clickElement(this.registerButton);
}

async SelectGender(gender: "male" | "female"){

    if(gender === "male"){
        await this.clickElement(this.gendermale);
    } else {
        await this.clickElement(this.genderfemale);
    }
}
async personalDetailsRegister(firstname:string, lastname:string, email:string, password:string, confirmpwd:string){
await this.enterText(this.firstname, firstname);
await this.enterText(this.lastname, lastname);
await this.enterText(this.email, email);
await this.enterText(this.password, password);
await this.enterText(this.confirmpwd,password);
await this.clickRegisterButton();

}
async verifyRegisterText(){
    await this.getElementText(this.verifyRegister);
}

async clickContinueButton(){
    await this.clickElement(this.continueButton);
}
async pause() {
  await this.page.pause();
}
}