import { test, expect } from '@playwright/test'
import{HomePage} from '../Pages/HomePage';

test.describe('Demo Web  Shop - Home Page', ()=>{

test('Verify Homepage navigation', async({page})=>{
const homePage = new HomePage(page);
await homePage.navigateToHomePage();
await expect(page).toHaveURL('/');
await expect(homePage.loginLink).toBeVisible();
await expect(homePage.registerLink).toBeVisible();
await expect(homePage.shoppingCartLink).toBeVisible();
await expect(homePage.searchBox).toBeVisible();
await expect(homePage.searchButton).toBeEnabled();
});
});
