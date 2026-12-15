import {test as base, expect} from '@playwright/test';
import {HomePage} from '../Pages/HomePage';
import {LoginPage} from '../Pages/LoginPage';
import {RegisterPage} from '../Pages/RegisterPage';

type MyFixtures={

homePage:HomePage;
loginPage:LoginPage;
registerPage: RegisterPage;

}

export const test=base.extend<MyFixtures>({
    homePage:async({page},use)=>{
        await use(new HomePage(page));
        },

        loginPage:async({page},use)=>{
            await use(new LoginPage(page));

        },
        registerPage:async({page},use)=> {
            await use(new RegisterPage(page));
        }
   
});
export{expect};