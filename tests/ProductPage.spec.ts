import{test,expect} from '@playwright/test'
import{HomePage} from '../Pages/HomePage'
import{Productpage} from '../Pages/Productpage'

test.describe('ProductPage functoinality', ()=>{

test('Check all elements visibility', async({page})=>{
const ppage = new Productpage(page);
const hpage = new HomePage(page);

await hpage.navigateToHomePage();
await expect(page).toHaveTitle("Demo Web Shop");
await expect(ppage.booksLink).toBeVisible();
await expect(ppage.sortbyDD).toBeVisible();
await expect(ppage.viewasDD).toBeVisible();
await expect(ppage.displayDD).toBeVisible();
})

    test('Buttons and link enabled/not', async({page})=>{
const ppage = new Productpage(page);
const hpage = new HomePage(page);
        
await expect(ppage.sortbyDD).toBeEnabled();
await expect(ppage.booksLink).toBeEnabled();
await expect(ppage.sortbyDD).toBeVisible();
await expect(ppage.viewasDD).toBeVisible();
await expect(ppage.pictureofHealthBook).toBeEnabled();
await expect(ppage.computingBook).toBeEnabled();

})

})



