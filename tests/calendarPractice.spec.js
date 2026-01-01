const {test,expect} = require('@playwright/test');

test.only('Calendar practice',async({page})=>{
const date= 10;
const month="6";
const year="2023";
const expectedDate=`${month}/${date}/${year}`;
   page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")

    
    await page.locator('.react-date-picker__inputGroup').waitFor();
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('[class*="calendar__navigation__label__labelText--from"]').click();
       await page.locator('[class*="calendar__navigation__label__labelText--from"]').click();
    await page.locator('[class*="decade-view__years__year"]').filter({hasText:year}).click();
    await page.locator('[class*="view__months__month"]').nth(Number(month)-1).click();  
    await page.locator('[class*="view__days__day"]').locator(`text=${date}`).click();   
   const dateInputs = await page.locator('.react-date-picker__inputGroup__input').all();
const actualDate = `${await dateInputs[0].inputValue()}/${await dateInputs[1].inputValue()}/${await dateInputs[2].inputValue()}`;
console.log(actualDate);
console.log(expectedDate);
expect(actualDate).toBe(expectedDate); 

}
);
