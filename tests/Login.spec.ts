// import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import {userData} from '../data/userData';
import{testDataGenerator} from '../Utils/testDataGenerator'
import{test,expect} from '../fixtures/testFixtures';
import {loginData} from '../data/loginData';
import{readFileSync} from 'fs';
// import{parse} from 
// const loginData = JSON.parse(
//   readFileSync('data/loginData1.json', 'utf-8')
// );
const csvData = readFileSync('data/loginData.csv', 'utf-8');
interface LoginData{
  testName: string;
  email:string;
  password: string
  }
  //
test.describe('Login functionality', () => {
  
  test.beforeEach(async({homePage, loginPage})=>{
 console.log("navigating to homepage");
 await homePage.navigateToHomePage();
  await loginPage.navigateToLoginPage();

})

  //  
  test(`Verify ${data.testName}`, async ({ homePage, loginPage }) => {
    // const homepage = new HomePage(page);
    // const loginpage = new LoginPage(page);
    const email = testDataGenerator.generateEmail();

    await homePage.navigateToHomePage();
    await homePage.clickLogin();
     
    await loginPage.login(loginData.validUser.email, loginData.validUser.password);
    await expect (loginPage.logoutButton).toBeVisible();
    await loginPage.Logout();
    })

  test('Verify Invalid Login', async({page})=>{
  const loginpage = new LoginPage(page);
 
  await loginpage.login(loginData.validUser.email, loginData.)

  })
});
test.afterEach(async()=>{
  console.log("Test Execution completed");
})

test.afterAll(async()=>{
  console.log('All Test completed');
})