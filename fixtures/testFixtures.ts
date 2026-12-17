import {test as base, expect} from '@playwright/test';
import {HomePage} from '../Pages/HomePage';
import {LoginPage} from '../Pages/LoginPage';
import {RegisterPage} from '../Pages/RegisterPage';
import {ProductPage}  from '../Pages/ProductPage';
import {CartPage}  from '../Pages/CartPage';

type MyFixtures={

homePage:HomePage;
loginPage:LoginPage;
registerPage: RegisterPage;
productPage: ProductPage;
cartPage: CartPage;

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
        },
        productPage:async({page},use)=>{
            await use(new ProductPage(page))
        },
        cartPage:async({page},use)=>{
            await use(new CartPage(page));
        }
   
})
export{expect};