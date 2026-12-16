
import{HomePage} from '../Pages/HomePage'
import{ProductPage} from '../Pages/ProductPage'
import {test, expect} from '../fixtures/testFixtures';

test.describe('ProductPage functoinality', ()=>{
    test.beforeAll(async()=>{
            console.log("starting the Demo web shop test suit");
        })
    
    
        test.beforeEach(async({homePage,productPage})=>{
            console.log("navigate to homepage");
            await homePage.navigateToHomePage();
            await productPage.navigateToBookspage();
        })

test('Check all elements visibility', async({homePage,productPage})=>{
await homePage.navigateToHomePage();
//await expect(homePage).toHaveTitle("Demo Web Shop");
await expect(productPage.booksLink).toBeVisible();
await expect(productPage.sortbyDD).toBeVisible();
await expect(productPage.viewasDD).toBeVisible();
await expect(productPage.displayDD).toBeVisible();
})

    test('Buttons and link enabled/not', async({productPage})=>{
        
await expect(productPage.sortbyDD).toBeEnabled();
await expect(productPage.booksLink).toBeEnabled();
await expect(productPage.sortbyDD).toBeVisible();
await expect(productPage.viewasDD).toBeVisible();
await expect(productPage.pictureofHealthBook).toBeEnabled();
await expect(productPage.computingBook).toBeEnabled();

})
test.afterEach(async=>{

    console.log("Test completed")
})
test.afterAll(async=>{
    console.log("All tests completed")
})

})


