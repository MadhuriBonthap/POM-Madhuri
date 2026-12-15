import {Page, Locator} from '@playwright/test'
export class BasePage{
    //Browser Page
protected readonly page:Page;
constructor(page:Page){
this.page=page;
}
//Navigate to application
async navigate(url:string){
    await this.page.goto(url);
}
//click element
async clickElement(locator:Locator){
    await locator.click();
}
//enter text
async enterText(locator:Locator,value:string){
    await locator.fill(value);
}
//Get text
async getElementText(locator:Locator){
    return await locator.innerText();
}
//Verify element visibility
async isElementVisible(locator:Locator){
    return await locator.isVisible();
}
//Select from dropdown list
async SelectOption(locator:Locator){
    const option = this.page.locator;
    return await locator.selectOption(option);
}
}