import { BasePage } from '../Pages/BasePage';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { RegisterPage} from '../Pages/RegisterPage';
import {userData } from '../data/userData';
import { testDataGenerator } from '../Utils/testDataGenerator';
import {test, expect} from '../fixtures/testFixtures';

test.describe('Register Functionality', ()=>{

    //execute once before test in this describe block
    test.beforeAll(async()=>{
        console.log("starting the Demo web shop test suit");
    })


    test.beforeEach(async({homePage,registerPage})=>{
        console.log("navigate to homepage");
        await homePage.navigateToHomePage();
        await homePage.clickRegister();
    })

test('Verify fields visibility and enability from Register Function', async({homePage,registerPage})=>{

await expect(registerPage.registerButton).toBeVisible();
await expect(registerPage.gendermale).toBeEnabled();
await registerPage.SelectGender("female");
await expect(registerPage.genderfemale).toBeEnabled();
await expect(registerPage.lastname).toBeEnabled();
await expect(registerPage.confirmpwd).toBeEnabled();
await expect(registerPage.registerButton).toBeEnabled();

});

test('Verify functionality of registration page elements', async({homePage,registerPage})=>{
    
const email = testDataGenerator.generateEmail();
await registerPage.personalDetailsRegister(userData.firstname, userData.lastname,email, userData.password, userData.password)
await registerPage.clickRegisterButton();
await expect(registerPage.verifyRegister).toHaveText('Your registration completed');
await registerPage.pause();
await registerPage.clickContinueButton();
 
})

test.afterEach(async()=>{
    console.log("'Test Execution completed");
});


test.afterAll(async()=>{
    console.log('All Test completed');
})


});