import{Page, Locator} from '@playwright/test'
import {BasePage} from './BasePage'

export class ProductPage extends BasePage{
readonly booksLink : Locator;
readonly sortbyDD: Locator;
readonly viewasDD: Locator;
readonly displayDD: Locator;
readonly filter: Locator;
readonly computingBook: Locator;
readonly copyofcomputingBook:Locator;
readonly pictureofFictionBook: Locator;
readonly pictureofHealthBook:Locator;

constructor(page:Page){
super(page);
this.booksLink = page.getByRole('link', {name:'BOOKS'});
this.sortbyDD= page.getByLabel('Sort by');
this.viewasDD= page.getByLabel('View as');
this.displayDD=page.getByLabel('Display');
this.filter= page.getByRole('link', {name:'Under25.00'});
this.computingBook = page.getByRole('img', {name: 'Picture of Computing and Internet'})
this.copyofcomputingBook= page.getByRole('img', {name: "Picture of Copy of Computing and Internet EX"})
this.pictureofFictionBook = page.getByRole('img', {name: "Picture of Fiction"})
this.pictureofHealthBook=page.getByRole('img', {name:'Picture of Health Book'});
}
async navigateToBookspage(){
    await this.navigate("https://demowebshop.tricentis.com/books");
}

async Clickbookslink(){
        await this.clickElement(this.booksLink);
    }
    async SelectSortBy(){
        await this.sortbyDD.selectOption({label:'any label'});
}
async SelectviewasDD(){
    await this.viewasDD.selectOption({label: "List"});
}
async DisplayDD(){
    await this.displayDD.selectOption({label: "12"})
}
async SelectFilter(){
    await this.clickElement(this.filter);
}

async SelectBook1(){
    await this.clickElement(this.computingBook);
}
async SelectBook2(){
    await this.clickElement(this.copyofcomputingBook);
}

async SelectBook3(){
    await this.clickElement(this.pictureofFictionBook);
}
async Book5(){
    await this.clickElement(this.pictureofHealthBook);
}
}